"""Exécution d'un flux : abonnements, réveils, évaluation et actions."""

from __future__ import annotations

import asyncio
import copy
from collections import deque
import logging
import time
from typing import TYPE_CHECKING, Any

from homeassistant.core import Context, Event, HomeAssistant, callback
from homeassistant.helpers.event import async_call_later, async_track_state_change_event
from homeassistant.helpers.template import Template
from homeassistant.util import dt as dt_util

from . import engine
from .const import DEFAULT_INTERVAL, SHARED_DATA

if TYPE_CHECKING:
    from .entity import HANodeEntity

_LOGGER = logging.getLogger(__name__)

# Garde-fous contre les boucles entre flux.
MAX_EVALUATIONS = 50
MAX_COMMANDS = 20
RATE_WINDOW = 10.0


def get_state(hass: HomeAssistant, entity_id: str) -> engine.StateInfo | None:
    state = hass.states.get(entity_id)
    if state is None:
        return None
    return engine.StateInfo(state.state, dict(state.attributes), state.last_changed.timestamp())


def child_unique_id(flow_id: str, spec: dict) -> str:
    return f"hanode_{flow_id}_{spec['key'].replace('/', '_')}_{spec['kind']}"


def build_context(
    hass: HomeAssistant,
    flow: dict,
    node_state: dict,
    current_value: Any,
    command_value: Any = None,
    seen_entities: set[str] | None = None,
) -> engine.EvalContext:
    def render(source: str, variables: dict[str, Any]) -> Any:
        info = Template(source, hass).async_render_to_info(variables)
        if seen_entities is not None:
            seen_entities.update(info.entities)
        return info.result()

    return engine.EvalContext(
        now=time.time(),
        local_now=dt_util.now(),
        get_state=lambda entity_id: get_state(hass, entity_id),
        render_template=render,
        current_value=current_value,
        command_value=command_value,
        state=node_state,
        interval=max(1.0, float(flow["options"].get("update_interval") or DEFAULT_INTERVAL)),
        shared=hass.data.get(SHARED_DATA, {}),
    )


def _specs(flow: dict) -> list[dict]:
    try:
        return engine.sub_entities(flow["graph"])
    except Exception:  # noqa: BLE001 - un graphe invalide n'a pas de sous-entités
        return []


class FlowRuntime:
    """État vivant d'un flux, indépendant de l'objet entité."""

    def __init__(self, hass: HomeAssistant, flow: dict, memory: dict | None) -> None:
        self.hass = hass
        self.flow = flow
        memory = memory or {}
        self.node_state: dict = copy.deepcopy(memory.get("nodes", {}))
        self.last_value: Any = memory.get("value")
        self.errors: dict[str, str] = {}
        self.action_error: str | None = None
        self.entity: HANodeEntity | None = None
        # Renseigné par le gestionnaire ; sert à créer les sous-entités.
        self.manager: Any = None
        self.children: dict[str, Any] = {}
        self.specs: list[dict] = _specs(flow)
        # Plan d'exécution gardé jusqu'à la prochaine modification du graphe.
        self._plan: engine.Plan | None = None
        self._refs: set[str] | None = None
        self.started = asyncio.Event()
        self.dirty = False
        self._template_entities: set[str] = set()
        self._tracked: set[str] = set()
        self._unsub_state = None
        self._unsub_wake = None
        self._evaluations: deque[float] = deque(maxlen=MAX_EVALUATIONS)
        self._commands: deque[float] = deque(maxlen=MAX_COMMANDS)
        self._tasks: set[asyncio.Task] = set()

    def plan(self) -> engine.Plan:
        if self._plan is None:
            self._plan = engine.Plan(self.flow["graph"])
        return self._plan

    def memory(self) -> dict:
        return {"nodes": engine.persistent_state(self.node_state), "value": self.last_value}

    @callback
    def start(self, entity: HANodeEntity) -> None:
        self.entity = entity
        self.started.set()
        self._template_entities = set()
        self._subscribe(force=True)
        starts = engine.unseeded(self.flow["graph"], self.node_state, dt_util.now())
        self.sync_children()
        self.refresh()
        self._seed(starts)

    @callback
    def stop(self) -> None:
        self.entity = None
        if self._unsub_state:
            self._unsub_state()
            self._unsub_state = None
        self._cancel_wake()
        for task in self._tasks:
            task.cancel()

    @callback
    def update(self, flow: dict) -> None:
        self.flow = flow
        self.specs = _specs(flow)
        self._plan = None
        self._refs = None
        self.errors = {}
        self.action_error = None
        self._template_entities = set()
        self._evaluations.clear()
        if self.entity is not None:
            self.entity.apply(flow)
            self._subscribe(force=True)
            starts = engine.unseeded(flow["graph"], self.node_state, dt_util.now())
            self.sync_children()
            self.refresh()
            self._seed(starts)

    @callback
    def relink_device(self) -> None:
        """Rattache l'entité et ses sous-entités à l'appareil choisi, s'il existe maintenant."""
        from .entity import link_device

        device_id = self.flow["options"].get("device_id")
        for entity in [self.entity, *self.children.values()]:
            if entity is not None:
                link_device(entity, self.hass, device_id)

    @callback
    def sync_children(self) -> None:
        """Crée, met à jour ou retire les sous-entités selon le graphe."""
        if self.manager is None:
            return
        wanted = {spec["key"]: spec for spec in self.specs}
        for key, child in list(self.children.items()):
            spec = wanted.get(key)
            if spec is None or spec["kind"] != child.spec["kind"]:
                del self.children[key]
                self.hass.async_create_task(self.manager.async_remove_child(child))
            else:
                child.apply_spec(spec)
        created: dict[str, list] = {}
        for key, spec in wanted.items():
            if key not in self.children and (child := self.manager.make_child(self, spec)):
                self.children[key] = child
                created.setdefault(spec["kind"], []).append(child)
        for kind, entities in created.items():
            self.manager.add_children(kind, entities)

    def _publish_children(self, outputs: dict) -> None:
        for child in self.children.values():
            # Les sorties du graphe sont rangées par identifiant de nœud, pas par identité.
            node = child.spec["node"]
            child.publish((outputs.get(node) or {}).get("value"), node in outputs)

    @callback
    def _seed(self, starts: dict) -> None:
        if not starts:
            return
        task = self.hass.async_create_task(self._async_seed(starts), eager_start=False)
        self._tasks.add(task)
        task.add_done_callback(self._tasks.discard)

    async def _async_seed(self, starts: dict) -> None:
        # Import tardif : ce module dépend lui-même de runtime.
        from .seed import async_seed

        seeded = await async_seed(self.hass, self.flow, starts)
        if seeded:
            self.node_state.update(seeded)
            self.refresh()

    @callback
    def reset(self) -> None:
        self.node_state = {}
        self.last_value = None
        self.dirty = True
        self.refresh()

    @callback
    def _subscribe(self, force: bool = False) -> None:
        if self._refs is None:
            self._refs = engine.referenced_entities(self.flow["graph"])
        wanted = self._refs | self._template_entities
        # Ne jamais se suivre soi-même : ce serait une boucle.
        if self.entity is not None:
            wanted.discard(self.entity.entity_id)
        if wanted == self._tracked and not force:
            return
        if self._unsub_state:
            self._unsub_state()
            self._unsub_state = None
        self._tracked = wanted
        if wanted:
            self._unsub_state = async_track_state_change_event(
                self.hass, list(wanted), self._state_changed
            )

    @callback
    def _state_changed(self, _event: Event) -> None:
        self.refresh()

    @callback
    def _woken(self, _now: Any) -> None:
        self._unsub_wake = None
        self.refresh()

    @callback
    def _cancel_wake(self) -> None:
        if self._unsub_wake:
            self._unsub_wake()
            self._unsub_wake = None

    @callback
    def refresh(self) -> None:
        if self.entity is None:
            return
        self._cancel_wake()
        now = time.monotonic()
        if (
            len(self._evaluations) == MAX_EVALUATIONS
            and now - self._evaluations[0] < RATE_WINDOW
        ):
            _LOGGER.warning(
                "%s est recalculé trop souvent (boucle entre entités ?), ralentissement",
                self.flow["name"],
            )
            self._evaluations.clear()
            self._unsub_wake = async_call_later(self.hass, RATE_WINDOW, self._woken)
            return
        self._evaluations.append(now)

        graph = self.flow["graph"]
        ctx = build_context(
            self.hass,
            self.flow,
            self.node_state,
            self.last_value,
            seen_entities=self._template_entities,
        )
        outputs, self.errors = self.plan().evaluate(ctx)
        result = engine.result_of(graph, outputs)
        self.dirty = True
        self._publish_children(outputs)

        if result and result["has_value"]:
            value, available = result.get("value"), result.get("available", True)
        else:
            value, available = self.last_value, result.get("available", True) if result else True
        if value is not None:
            self.last_value = value
        attributes = (result or {}).get("attributes") or {}
        try:
            self.entity.publish(value, available, attributes)
        except Exception as err:  # noqa: BLE001 - valeur incompatible avec le type choisi
            output = next((n["id"] for n in graph["nodes"] if n["type"] == "output"), "output")
            self.errors[output] = str(err)
            _LOGGER.warning("%s : valeur refusée : %s", self.flow["name"], err)
        self._subscribe()
        if ctx.wake is not None:
            self._unsub_wake = async_call_later(
                self.hass, max(0.2, ctx.wake - time.time()), self._woken
            )

    def has_state_link(self) -> bool:
        result = engine.result_of(self.flow["graph"], {})
        return bool(result and result["has_value"])

    @callback
    def command(self, trigger: str, value: Any, context: Context | None) -> None:
        """Une entité commandable a été actionnée."""
        now = time.monotonic()
        if len(self._commands) == MAX_COMMANDS and now - self._commands[0] < RATE_WINDOW:
            _LOGGER.warning(
                "%s : trop de commandes rapprochées (boucle ?), commande ignorée",
                self.flow["name"],
            )
            return
        self._commands.append(now)

        # Sans état calculé, l'entité mémorise ce qu'on lui demande.
        if value is not None and not self.has_state_link():
            self.last_value = value
            self.dirty = True
        self.refresh()

        task = self.hass.async_create_background_task(
            self._run_actions(trigger, value, context), f"hanode_actions_{self.flow['id']}"
        )
        self._tasks.add(task)
        task.add_done_callback(self._tasks.discard)

    async def _run_actions(self, trigger: str, value: Any, context: Context | None) -> None:
        graph = self.flow["graph"]

        def snapshot() -> dict:
            ctx = build_context(
                self.hass,
                self.flow,
                copy.deepcopy(self.node_state),
                self.last_value,
                command_value=value,
            )
            return self.plan().evaluate(ctx)[0]

        async def call_service(domain: str, service: str, data: dict, targets: list[str]) -> None:
            await self.hass.services.async_call(
                domain,
                service,
                data,
                blocking=True,
                context=context,
                target={"entity_id": targets} if targets else None,
            )

        try:
            await engine.run_event(graph, trigger, snapshot, call_service, asyncio.sleep)
            self.action_error = None
        except Exception as err:  # noqa: BLE001 - affiché dans l'éditeur
            self.action_error = str(err)
            _LOGGER.warning("%s : échec d'une action : %s", self.flow["name"], err)
