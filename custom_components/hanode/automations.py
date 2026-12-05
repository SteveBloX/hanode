"""Exécution d'une automatisation : abonnements, réveils, déclencheurs et actions."""

from __future__ import annotations

import asyncio
import copy
from collections import deque
import logging
import time
from typing import Any

from homeassistant.core import Context, Event, HomeAssistant, callback
from homeassistant.helpers.event import async_call_later, async_track_state_change_event

from . import engine
from .runtime import build_context

_LOGGER = logging.getLogger(__name__)

MODES = ("single", "restart", "parallel")
JOURNAL_SIZE = 20
# Garde-fou contre les boucles : une automatisation qui se relance elle-même.
MAX_RUNS = 20
RATE_WINDOW = 10.0


class AutomationRuntime:
    """État vivant d'une automatisation. Elle n'a pas d'entité : seul le graphe compte."""

    # Même interface que `FlowRuntime` pour l'aperçu de l'éditeur.
    last_value: Any = None

    def __init__(self, hass: HomeAssistant, automation: dict, memory: dict | None) -> None:
        self.hass = hass
        self.automation = automation
        self._plan: engine.Plan | None = None
        self._refs: set[str] | None = None
        memory = memory or {}
        self.node_state: dict = copy.deepcopy(memory.get("nodes", {}))
        self.last_triggered: float | None = memory.get("last_triggered")
        self.errors: dict[str, str] = {}
        self.journal: deque[dict] = deque(maxlen=JOURNAL_SIZE)
        self.dirty = False
        self.armed = False
        self._tracker: engine.TriggerTracker | None = None
        self._template_entities: set[str] = set()
        self._tracked: set[str] = set()
        self._unsub_state = None
        self._unsub_wake = None
        self._tasks: set[asyncio.Task] = set()
        self._starts: deque[float] = deque(maxlen=MAX_RUNS)
        # Nouveaux états reçus depuis le dernier calcul.
        self._events: list[tuple[str, engine.StateInfo | None]] = []

    @property
    def action_error(self) -> str | None:
        """Erreur de la dernière exécution, affichée dans l'éditeur."""
        last = self.journal[0] if self.journal else None
        return last["error"] if last and last["status"] == "error" else None

    @property
    def busy(self) -> bool:
        return any(not task.done() for task in self._tasks)

    def plan(self) -> engine.Plan:
        if self._plan is None:
            self._plan = engine.Plan(self.automation["graph"])
        return self._plan

    def memory(self) -> dict:
        return {"nodes": engine.persistent_state(self.node_state), "last_triggered": self.last_triggered}

    # --- Cycle de vie ---------------------------------------------------------

    @callback
    def start(self) -> None:
        """Observe les entités et déclenche. Sans effet si l'automatisation est désactivée."""
        self.stop()
        if not self.automation["enabled"]:
            return
        self.armed = True
        self._tracker = engine.TriggerTracker(self.automation["graph"])
        self._template_entities = set()
        self.refresh()

    @callback
    def stop(self) -> None:
        self.armed = False
        self._tracker = None
        if self._unsub_state:
            self._unsub_state()
            self._unsub_state = None
        self._tracked = set()
        self._events = []
        self._cancel_wake()
        for task in list(self._tasks):
            task.cancel()

    @callback
    def update(self, automation: dict, started: bool) -> None:
        self.automation = automation
        self._plan: engine.Plan | None = None
        self._refs: set[str] | None = None
        self.errors = {}
        if started:
            self.start()
        else:
            self.stop()

    # --- Observation ------------------------------------------------------------

    @callback
    def _state_changed(self, event: Event) -> None:
        state = event.data.get("new_state")
        info = engine.StateInfo(state.state, dict(state.attributes), state.last_changed.timestamp()) if state else None
        self._events.append((event.data["entity_id"], info))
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
    def _subscribe(self) -> None:
        if self._refs is None:
            self._refs = engine.watched_entities(self.automation["graph"])
        wanted = self._refs | self._template_entities
        if wanted == self._tracked:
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
    def refresh(self) -> None:
        """Recalcule le graphe et lance les déclencheurs qui viennent de se produire."""
        if self._tracker is None:
            return
        self._cancel_wake()
        graph = self.automation["graph"]
        ctx = build_context(
            self.hass, {"options": {}}, self.node_state, None, seen_entities=self._template_entities
        )
        outputs, self.errors = self.plan().evaluate(ctx)
        self.dirty = True
        events, self._events = self._events, []
        fired = self._tracker.update(ctx, outputs, events)
        self._subscribe()
        wakes = [when for when in (ctx.wake, self._tracker.wake) if when is not None]
        if wakes:
            self._unsub_wake = async_call_later(
                self.hass, max(0.2, min(wakes) - time.time()), self._woken
            )
        for node_id in fired:
            self.trigger(node_id)

    # --- Exécution --------------------------------------------------------------

    def _label(self, node_id: str) -> str:
        node = next((n for n in self.automation["graph"]["nodes"] if n["id"] == node_id), None)
        if node is None:
            return node_id
        label = engine.NODES[node["type"]].label
        entity_id = (node.get("config") or {}).get("entity_id")
        return f"{label} ({entity_id})" if entity_id else label

    def _log(self, trigger: str, status: str, error: str | None = None) -> dict:
        entry = {"t": time.time(), "trigger": trigger, "status": status, "error": error, "steps": []}
        self.journal.appendleft(entry)
        return entry

    @callback
    def trigger(self, node_id: str, manual: bool = False) -> asyncio.Task | None:
        """Lance les actions d'un déclencheur, selon le mode d'exécution."""
        label = ("Lancement manuel : " if manual else "") + self._label(node_id)
        now = time.monotonic()
        if not manual and len(self._starts) == MAX_RUNS and now - self._starts[0] < RATE_WINDOW:
            _LOGGER.warning(
                "%s : trop de déclenchements rapprochés (boucle ?), ignoré", self.automation["name"]
            )
            self._log(label, "skipped", "Trop de déclenchements rapprochés (boucle ?)")
            return None
        mode = self.automation.get("mode", "single")
        active = [task for task in self._tasks if not task.done()]
        if active and mode == "single":
            self._log(label, "skipped", "Déjà en cours d'exécution (mode « une seule »)")
            return None
        if mode == "restart":
            for task in active:
                task.cancel()
        self._starts.append(now)
        entry = self._log(label, "running")
        self.last_triggered = entry["t"]
        self.dirty = True
        task = self.hass.async_create_background_task(
            self._run(node_id, entry), f"hanode_automation_{self.automation['id']}"
        )
        self._tasks.add(task)
        task.add_done_callback(self._tasks.discard)
        return task

    async def async_run_now(self, node_id: str) -> dict:
        """Lancement manuel : attend un peu le résultat pour le montrer tout de suite."""
        nodes = {n["id"]: n["type"] for n in self.automation["graph"]["nodes"]}
        if nodes.get(node_id) not in engine.TRIGGER_TYPES:
            raise engine.GraphError("Ce nœud n'est pas un déclencheur")
        task = self.trigger(node_id, manual=True)
        if task is not None:
            await asyncio.wait({task}, timeout=5)
        return self.journal[0]

    async def _run(self, node_id: str, entry: dict) -> None:
        graph = self.automation["graph"]
        context = Context()

        def snapshot() -> dict:
            ctx = build_context(
                self.hass, {"options": {}}, copy.deepcopy(self.node_state), None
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
            await engine.run_from(
                graph, [node_id], snapshot, call_service, asyncio.sleep, entry["steps"].append
            )
            entry["status"] = "ok"
        except asyncio.CancelledError:
            entry["status"] = "interrupted"
            raise
        except Exception as err:  # noqa: BLE001 - affiché dans le journal
            entry["status"], entry["error"] = "error", str(err)
            _LOGGER.warning("%s : échec d'une action : %s", self.automation["name"], err)
