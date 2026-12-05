"""Gestion des flux : stockage et cycle de vie des entités."""

from __future__ import annotations

import asyncio
import json
from collections.abc import Callable
from datetime import timedelta
from typing import Any
import uuid

import voluptuous as vol

from homeassistant.const import EVENT_HOMEASSISTANT_STARTED, EVENT_HOMEASSISTANT_STOP
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.start import async_at_started
from homeassistant.helpers.storage import Store

from . import engine
from .automations import MODES, AutomationRuntime
from .const import (
    AUTOMATIONS_KEY,
    DOMAIN,
    FLOWS_KEY,
    SAVE_INTERVAL_MINUTES,
    SHARED_DATA,
    SHARED_KEY,
    STATE_KEY,
    STORAGE_VERSION,
)
from .runtime import FlowRuntime, child_unique_id

NODE_SCHEMA = vol.Schema(
    {
        vol.Required("id"): cv.string,
        vol.Required("type"): cv.string,
        vol.Required("position"): {vol.Required("x"): vol.Coerce(float), vol.Required("y"): vol.Coerce(float)},
        vol.Optional("config", default=dict): dict,
    }
)

EDGE_SCHEMA = vol.Schema(
    {
        vol.Required("id"): cv.string,
        vol.Required("source"): cv.string,
        vol.Required("sourceHandle"): cv.string,
        vol.Required("target"): cv.string,
        vol.Required("targetHandle"): cv.string,
    }
)

OPTIONAL_TEXT = vol.Any(None, str)

OPTIONS_SCHEMA = vol.Schema(
    {
        vol.Optional("unit_of_measurement"): OPTIONAL_TEXT,
        vol.Optional("device_class"): OPTIONAL_TEXT,
        vol.Optional("state_class"): OPTIONAL_TEXT,
        vol.Optional("icon"): OPTIONAL_TEXT,
        vol.Optional("device_id"): OPTIONAL_TEXT,
        vol.Optional("precision"): vol.Any(None, vol.All(vol.Coerce(int), vol.Range(min=0, max=10))),
        vol.Optional("write_interval"): vol.Any(None, vol.All(vol.Coerce(float), vol.Range(min=0, max=86400))),
        vol.Optional("update_interval"): vol.Any(None, vol.All(vol.Coerce(float), vol.Range(min=1, max=3600))),
        vol.Optional("min"): vol.Any(None, vol.Coerce(float)),
        vol.Optional("max"): vol.Any(None, vol.Coerce(float)),
        vol.Optional("step"): vol.Any(None, vol.All(vol.Coerce(float), vol.Range(min=0.001))),
        vol.Optional("mode"): vol.Any(None, vol.In(["auto", "box", "slider"])),
        vol.Optional("options"): [str],
        vol.Optional("min_length"): vol.Any(None, vol.All(vol.Coerce(int), vol.Range(min=0, max=255))),
        vol.Optional("max_length"): vol.Any(None, vol.All(vol.Coerce(int), vol.Range(min=1, max=255))),
    }
)

GRAPH_SCHEMA = {
    vol.Required("nodes"): [NODE_SCHEMA],
    vol.Required("edges"): [EDGE_SCHEMA],
}

# Catégorie de rangement dans la liste de l'éditeur.
FOLDER = vol.Any(None, vol.All(str, vol.Strip, vol.Length(max=60)))

AUTOMATION_SCHEMA = vol.Schema(
    {
        vol.Optional("id"): vol.Any(None, str),
        vol.Required("name"): vol.All(str, vol.Strip, vol.Length(min=1, max=100)),
        vol.Optional("mode", default="single"): vol.In(MODES),
        vol.Optional("folder"): FOLDER,
        vol.Required("graph"): GRAPH_SCHEMA,
    },
    extra=vol.REMOVE_EXTRA,
)

FLOW_SCHEMA = vol.Schema(
    {
        vol.Optional("id"): vol.Any(None, str),
        vol.Required("name"): vol.All(str, vol.Strip, vol.Length(min=1, max=100)),
        vol.Required("platform"): vol.In(engine.PLATFORMS),
        vol.Optional("options", default=dict): OPTIONS_SCHEMA,
        vol.Optional("folder"): FOLDER,
        vol.Required("graph"): GRAPH_SCHEMA,
    },
    extra=vol.REMOVE_EXTRA,
)


def check_options(platform: str, options: dict) -> None:
    if platform == "select" and not [o for o in options.get("options") or [] if o.strip()]:
        raise engine.GraphError("Ajoutez au moins une option à la liste")
    if platform == "number":
        low = options.get("min")
        high = options.get("max")
        if (0 if low is None else low) >= (100 if high is None else high):
            raise engine.GraphError("Le minimum doit être inférieur au maximum")
    if platform == "text":
        if (options.get("min_length") or 0) > (options.get("max_length") or 255):
            raise engine.GraphError("Longueurs minimale et maximale incohérentes")


class FlowManager:
    def __init__(self, hass: HomeAssistant, entry_id: str) -> None:
        self.hass = hass
        self.entry_id = entry_id
        self._flow_store: Store[dict] = Store(hass, STORAGE_VERSION, FLOWS_KEY)
        self._state_store: Store[dict] = Store(hass, STORAGE_VERSION, STATE_KEY)
        self._shared_store: Store[dict] = Store(hass, STORAGE_VERSION, SHARED_KEY)
        self._automation_store: Store[dict] = Store(hass, STORAGE_VERSION, AUTOMATIONS_KEY)
        self.runtimes: dict[str, FlowRuntime] = {}
        self.automations: dict[str, AutomationRuntime] = {}
        # Les automatisations attendent la fin du démarrage : les états sont alors tous connus.
        self._started = False
        self._adders: dict[str, Callable] = {}
        self._factories: dict[str, Callable] = {}
        self._child_classes: dict[str, Callable] = {}
        self._saved_state: str | None = None
        self._unsubs: list[Callable] = []

    async def async_load(self) -> None:
        flows = (await self._flow_store.async_load() or {}).get("flows", [])
        memory = await self._state_store.async_load() or {}
        shared = await self._shared_store.async_load()
        if shared is None:
            shared = engine.shared_from_flows(flows)
        self.hass.data[SHARED_DATA] = shared
        for flow in flows:
            self.runtimes[flow["id"]] = self._runtime(flow, memory.get(flow["id"]))
        automations = (await self._automation_store.async_load() or {}).get("automations", [])
        for automation in automations:
            self.automations[automation["id"]] = AutomationRuntime(
                self.hass, automation, memory.get(automation["id"])
            )
        self._unsubs.append(
            async_track_time_interval(
                self.hass, self._periodic_save, timedelta(minutes=SAVE_INTERVAL_MINUTES)
            )
        )
        self._unsubs.append(
            self.hass.bus.async_listen(EVENT_HOMEASSISTANT_STOP, self._periodic_save)
        )
        # L'appareil d'une autre intégration peut apparaître après nos entités.
        self._unsubs.append(
            self.hass.bus.async_listen(dr.EVENT_DEVICE_REGISTRY_UPDATED, self._device_registry_updated)
        )
        self._unsubs.append(
            self.hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, self._relink_devices)
        )

    @callback
    def start_automations(self) -> None:
        """À appeler une fois les entités créées ; attend la fin du démarrage de Home Assistant.

        Les automatisations prennent alors l'état de départ de chaque déclencheur : ni les
        entités qui n'existent pas encore ni celles pas encore restaurées ne comptent.
        """
        self._unsubs.append(async_at_started(self.hass, self._start_automations))

    @callback
    def _start_automations(self, _hass: HomeAssistant) -> None:
        self._started = True
        for runtime in self.automations.values():
            runtime.start()

    async def async_unload(self) -> None:
        for runtime in self.automations.values():
            runtime.stop()
        await self.async_save_state()
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()

    @callback
    def _device_registry_updated(self, event: Any) -> None:
        if event.data.get("action") != "create":
            return
        for runtime in self.runtimes.values():
            if runtime.flow["options"].get("device_id") == event.data.get("device_id"):
                runtime.relink_device()

    @callback
    def _relink_devices(self, _event: Any = None) -> None:
        for runtime in self.runtimes.values():
            if runtime.flow["options"].get("device_id"):
                runtime.relink_device()

    async def _periodic_save(self, _event: Any) -> None:
        if any(runtime.dirty for runtime in [*self.runtimes.values(), *self.automations.values()]):
            await self.async_save_state()

    async def async_save_state(self) -> None:
        data = {}
        for flow_id, runtime in self.runtimes.items():
            data[flow_id] = runtime.memory()
            runtime.dirty = False
        for automation_id, automation in self.automations.items():
            data[automation_id] = automation.memory()
            automation.dirty = False
        # Rien de nouveau depuis la dernière fois : pas d'écriture sur le disque.
        snapshot = json.dumps(data, sort_keys=True, default=str)
        if snapshot == self._saved_state:
            return
        self._saved_state = snapshot
        await self._state_store.async_save(data)

    async def _async_save_flows(self) -> None:
        await self._flow_store.async_save({"flows": [r.flow for r in self.runtimes.values()]})

    @callback
    def register_platform(
        self, platform: str, factory: Callable, async_add_entities: Callable, child_class: Callable | None = None
    ) -> None:
        self._factories[platform] = factory
        self._adders[platform] = async_add_entities
        if child_class is not None:
            self._child_classes[platform] = child_class
        async_add_entities(
            [factory(r) for r in self.runtimes.values() if r.flow["platform"] == platform]
        )
        # Les sous-entités de cette plateforme peuvent maintenant être créées.
        for runtime in self.runtimes.values():
            runtime.sync_children()
        self._relink_devices()

    def make_child(self, runtime: FlowRuntime, spec: dict) -> Any:
        cls = self._child_classes.get(spec["kind"])
        return cls(runtime, spec) if cls and spec["kind"] in self._adders else None

    def add_children(self, kind: str, entities: list) -> None:
        self._adders[kind](entities)

    async def async_remove_child(self, child: Any) -> None:
        registry = er.async_get(self.hass)
        if child.entity_id and registry.async_get(child.entity_id):
            registry.async_remove(child.entity_id)
        elif child.hass is not None:
            await child.async_remove(force_remove=True)

    def _runtime(self, flow: dict, memory: dict | None) -> FlowRuntime:
        runtime = FlowRuntime(self.hass, flow, memory)
        runtime.manager = self
        return runtime

    def entity_id(self, flow: dict) -> str | None:
        return er.async_get(self.hass).async_get_entity_id(
            flow["platform"], DOMAIN, f"{DOMAIN}_{flow['id']}"
        )

    def describe(self, flow_id: str) -> dict:
        runtime = self.runtimes[flow_id]
        entity_id = self.entity_id(runtime.flow)
        state = self.hass.states.get(entity_id) if entity_id else None
        registry = er.async_get(self.hass)
        return {
            **runtime.flow,
            "sub_entities": [
                {
                    **spec,
                    "entity_id": registry.async_get_entity_id(spec["kind"], DOMAIN, child_unique_id(flow_id, spec)),
                }
                for spec in runtime.specs
            ],
            "entity_id": entity_id,
            "state": state.state if state else None,
            "action_error": runtime.action_error,
        }

    async def async_save_flow(self, data: dict) -> dict:
        flow = FLOW_SCHEMA(data)
        engine.validate(flow["graph"], flow["platform"])
        check_options(flow["platform"], flow["options"])
        if (device_id := flow["options"].get("device_id")) and dr.async_get(self.hass).async_get(device_id) is None:
            raise engine.GraphError("Appareil introuvable")

        flow_id = flow.get("id")
        runtime = self.runtimes.get(flow_id) if flow_id else None
        if runtime is None:
            flow["id"] = uuid.uuid4().hex
            runtime = self._runtime(flow, None)
            self.runtimes[flow["id"]] = runtime
            await self._async_save_flows()
            self._adders[flow["platform"]]([self._factories[flow["platform"]](runtime)])
            # Attend l'enregistrement de l'entité pour renvoyer son identifiant.
            try:
                await asyncio.wait_for(runtime.started.wait(), 5)
            except TimeoutError:
                pass
        else:
            if runtime.flow["platform"] != flow["platform"]:
                raise engine.GraphError("Le type d'une entité existante ne peut pas changer")
            runtime.update(flow)
            await self._async_save_flows()
            if entity_id := self.entity_id(flow):
                er.async_get(self.hass).async_update_entity(entity_id, original_name=flow["name"])
        # Les sous-entités nouvelles s'enregistrent un peu après : on les attend pour répondre.
        for _ in range(30):
            if all(item["entity_id"] for item in self.describe(flow["id"])["sub_entities"]):
                break
            await asyncio.sleep(0.1)
        return self.describe(flow["id"])

    async def async_save_shared(self, group: str, values: dict) -> dict:
        """Modifie des réglages communs et recalcule les entités."""
        shared = dict(self.hass.data.get(SHARED_DATA, {}))
        shared[group] = {**shared.get(group, {}), **engine.check_shared(group, values)}
        self.hass.data[SHARED_DATA] = shared
        await self._shared_store.async_save(shared)
        for runtime in self.runtimes.values():
            runtime.refresh()
        return shared

    async def async_delete_flow(self, flow_id: str) -> None:
        runtime = self.runtimes.get(flow_id)
        if runtime is None:
            return
        for child in list(runtime.children.values()):
            await self.async_remove_child(child)
        runtime.children.clear()
        entity_id = self.entity_id(runtime.flow)
        entity = runtime.entity
        runtime.stop()
        if entity_id:
            er.async_get(self.hass).async_remove(entity_id)
        elif entity is not None:
            await entity.async_remove(force_remove=True)
        del self.runtimes[flow_id]
        await self._async_save_flows()
        await self.async_save_state()

    # --- Automatisations ------------------------------------------------------

    async def _async_save_automations(self) -> None:
        await self._automation_store.async_save(
            {"automations": [r.automation for r in self.automations.values()]}
        )

    def describe_automation(self, automation_id: str) -> dict:
        runtime = self.automations[automation_id]
        return {
            **runtime.automation,
            # Même forme qu'une entité pour l'éditeur.
            "platform": engine.AUTOMATION,
            "options": {},
            "last_triggered": runtime.last_triggered,
            "busy": runtime.busy,
            "action_error": runtime.action_error,
        }

    async def async_save_automation(self, data: dict) -> dict:
        automation = AUTOMATION_SCHEMA(data)
        engine.validate(automation["graph"], engine.AUTOMATION)

        runtime = self.automations.get(automation.get("id") or "")
        if runtime is None:
            automation["id"] = uuid.uuid4().hex
            automation["enabled"] = True
            runtime = self.automations[automation["id"]] = AutomationRuntime(self.hass, automation, None)
        else:
            # L'activation se règle à part : enregistrer ne la change pas.
            automation["enabled"] = runtime.automation["enabled"]
        runtime.update(automation, self._started)
        await self._async_save_automations()
        return self.describe_automation(automation["id"])

    async def async_enable_automation(self, automation_id: str, enabled: bool) -> dict:
        runtime = self.automations.get(automation_id)
        if runtime is None:
            raise engine.GraphError("Automatisation introuvable")
        runtime.update({**runtime.automation, "enabled": enabled}, self._started)
        await self._async_save_automations()
        return self.describe_automation(automation_id)

    async def async_delete_automation(self, automation_id: str) -> None:
        runtime = self.automations.pop(automation_id, None)
        if runtime is None:
            return
        runtime.stop()
        await self._async_save_automations()
        await self.async_save_state()
