"""API WebSocket utilisée par l'éditeur (réservée aux administrateurs)."""

from __future__ import annotations

import copy
import asyncio
import time
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.components.binary_sensor import BinarySensorDeviceClass
from homeassistant.components.button import ButtonDeviceClass
from homeassistant.components.number import NumberDeviceClass
from homeassistant.components.sensor import SensorDeviceClass, SensorStateClass
from homeassistant.components.switch import SwitchDeviceClass
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback
from homeassistant.util import dt as dt_util

from . import engine
from .const import DOMAIN, SHARED_DATA, VERSION
from .entity import json_safe
from .manager import FlowManager
from .runtime import build_context


@callback
def async_register(hass: HomeAssistant) -> None:
    for command in (
        ws_info,
        ws_list,
        ws_save,
        ws_delete,
        ws_reset,
        ws_preview,
        ws_history,
        ws_settings,
        ws_automations_list,
        ws_automations_save,
        ws_automations_delete,
        ws_automations_enable,
        ws_automations_run,
        ws_automations_journal,
    ):
        websocket_api.async_register_command(hass, command)


def _manager(hass: HomeAssistant) -> FlowManager:
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.state is ConfigEntryState.LOADED:
            return entry.runtime_data
    raise engine.GraphError("HANode n'est pas chargé")


def _send_error(connection, msg: dict, err: Exception) -> None:
    connection.send_error(msg["id"], "invalid", str(err))


def _values(enum) -> list[str]:
    return sorted(item.value for item in enum)


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): "hanode/info"})
@callback
def ws_info(hass, connection, msg) -> None:
    connection.send_result(
        msg["id"],
        {
            "version": VERSION,
            "catalog": engine.catalog(),
            "device_classes": {
                "sensor": [v for v in _values(SensorDeviceClass) if v != "enum"],
                "binary_sensor": _values(BinarySensorDeviceClass),
                "number": _values(NumberDeviceClass),
                "switch": _values(SwitchDeviceClass),
                "button": _values(ButtonDeviceClass),
            },
            "state_classes": _values(SensorStateClass),
            "shared": hass.data.get(SHARED_DATA, {}),
        },
    )


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): "hanode/settings/save",
        vol.Required("group"): str,
        vol.Required("values"): dict,
    }
)
@websocket_api.async_response
async def ws_settings(hass, connection, msg) -> None:
    try:
        result = await _manager(hass).async_save_shared(msg["group"], msg["values"])
    except engine.GraphError as err:
        _send_error(connection, msg, err)
        return
    connection.send_result(msg["id"], result)


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): "hanode/flows/list"})
@callback
def ws_list(hass, connection, msg) -> None:
    try:
        manager = _manager(hass)
    except engine.GraphError as err:
        _send_error(connection, msg, err)
        return
    connection.send_result(msg["id"], [manager.describe(flow_id) for flow_id in manager.runtimes])


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): "hanode/flows/save", vol.Required("flow"): dict}
)
@websocket_api.async_response
async def ws_save(hass, connection, msg) -> None:
    try:
        result = await _manager(hass).async_save_flow(msg["flow"])
    except (engine.GraphError, vol.Invalid, ValueError) as err:
        _send_error(connection, msg, err)
        return
    connection.send_result(msg["id"], result)


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): "hanode/flows/delete", vol.Required("flow_id"): str}
)
@websocket_api.async_response
async def ws_delete(hass, connection, msg) -> None:
    try:
        await _manager(hass).async_delete_flow(msg["flow_id"])
    except engine.GraphError as err:
        _send_error(connection, msg, err)
        return
    connection.send_result(msg["id"])


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): "hanode/flows/reset", vol.Required("flow_id"): str}
)
@callback
def ws_reset(hass, connection, msg) -> None:
    try:
        runtime = _manager(hass).runtimes.get(msg["flow_id"])
    except engine.GraphError as err:
        _send_error(connection, msg, err)
        return
    if runtime:
        runtime.reset()
    connection.send_result(msg["id"])


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): "hanode/preview", vol.Required("flow"): dict}
)
@callback
def ws_preview(hass, connection, msg) -> None:
    """Évalue un brouillon avec les états actuels, sans rien modifier."""
    flow: dict[str, Any] = msg["flow"]
    try:
        manager = _manager(hass)
        graph = flow.get("graph") or {"nodes": [], "edges": []}
        engine.validate(graph, flow.get("platform"), strict=False)
        flow_id = flow.get("id") or ""
        runtime = manager.runtimes.get(flow_id) or manager.automations.get(flow_id)
        ctx = build_context(
            hass,
            {"options": flow.get("options") or {}},
            copy.deepcopy(runtime.node_state) if runtime else {},
            runtime.last_value if runtime else None,
        )
        outputs, errors = engine.evaluate(graph, ctx)
        result = engine.result_of(graph, outputs)
    except (engine.GraphError, KeyError, TypeError, ValueError) as err:
        _send_error(connection, msg, err)
        return
    connection.send_result(
        msg["id"],
        json_safe(
            {
                "outputs": outputs,
                "errors": errors,
                "result": result,
                "action_error": runtime.action_error if runtime else None,
                "runtime_errors": runtime.errors if runtime else {},
            }
        ),
    )

# --- Automatisations ----------------------------------------------------------


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): "hanode/automations/list"})
@callback
def ws_automations_list(hass, connection, msg) -> None:
    try:
        manager = _manager(hass)
    except engine.GraphError as err:
        _send_error(connection, msg, err)
        return
    connection.send_result(
        msg["id"], [manager.describe_automation(automation_id) for automation_id in manager.automations]
    )


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): "hanode/automations/save", vol.Required("automation"): dict}
)
@websocket_api.async_response
async def ws_automations_save(hass, connection, msg) -> None:
    try:
        result = await _manager(hass).async_save_automation(msg["automation"])
    except (engine.GraphError, vol.Invalid, ValueError) as err:
        _send_error(connection, msg, err)
        return
    connection.send_result(msg["id"], result)


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): "hanode/automations/delete", vol.Required("automation_id"): str}
)
@websocket_api.async_response
async def ws_automations_delete(hass, connection, msg) -> None:
    try:
        await _manager(hass).async_delete_automation(msg["automation_id"])
    except engine.GraphError as err:
        _send_error(connection, msg, err)
        return
    connection.send_result(msg["id"])


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): "hanode/automations/enable",
        vol.Required("automation_id"): str,
        vol.Required("enabled"): bool,
    }
)
@websocket_api.async_response
async def ws_automations_enable(hass, connection, msg) -> None:
    try:
        result = await _manager(hass).async_enable_automation(msg["automation_id"], msg["enabled"])
    except engine.GraphError as err:
        _send_error(connection, msg, err)
        return
    connection.send_result(msg["id"], result)


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): "hanode/automations/run",
        vol.Required("automation_id"): str,
        vol.Required("node_id"): str,
    }
)
@websocket_api.async_response
async def ws_automations_run(hass, connection, msg) -> None:
    """Lance les actions d'un déclencheur sans attendre qu'il se produise."""
    try:
        runtime = _manager(hass).automations.get(msg["automation_id"])
        if runtime is None:
            raise engine.GraphError("Automatisation introuvable")
        entry = await runtime.async_run_now(msg["node_id"])
    except engine.GraphError as err:
        _send_error(connection, msg, err)
        return
    connection.send_result(msg["id"], entry)


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): "hanode/automations/journal", vol.Required("automation_id"): str}
)
@callback
def ws_automations_journal(hass, connection, msg) -> None:
    try:
        runtime = _manager(hass).automations.get(msg["automation_id"])
    except engine.GraphError as err:
        _send_error(connection, msg, err)
        return
    connection.send_result(msg["id"], list(runtime.journal) if runtime else [])


HISTORY_FRAMES = 360
MAX_HISTORY_SPAN = 31 * 86400

# Dernière lecture du recorder, et rejeu en cours par connexion.
HISTORY_CACHE = f"{DOMAIN}_history_cache"
REPLAYS = f"{DOMAIN}_replays"


async def _load_history(
    hass: HomeAssistant, entity_ids: list[str], start: float, end: float
) -> dict[str, list[tuple[float, engine.StateInfo]]]:
    """États enregistrés par le recorder, y compris celui en cours à `start`."""
    if not entity_ids:
        return {}
    # Retoucher le graphe ne change pas le passé : inutile de relire la même période.
    cached = hass.data.get(HISTORY_CACHE)
    if cached and cached[0] == (start, end) and set(entity_ids) <= cached[1]:
        return {i: cached[2][i] for i in entity_ids if i in cached[2]}
    if "recorder" not in hass.config.components:
        raise engine.GraphError("L'historique de Home Assistant (recorder) n'est pas activé")
    from homeassistant.components.recorder import get_instance, history

    def read() -> dict[str, list[tuple[float, engine.StateInfo]]]:
        # Le format compact évite de créer un objet State par mesure : un capteur
        # rapide en enregistre des dizaines de milliers par jour.
        states = history.get_significant_states(
            hass,
            dt_util.utc_from_timestamp(start),
            dt_util.utc_from_timestamp(end),
            entity_ids,
            include_start_time_state=True,
            significant_changes_only=False,
            compressed_state_format=True,
        )
        return {
            entity_id: [
                (
                    max(start, row["lu"]),
                    engine.StateInfo(row["s"], row.get("a") or {}, row.get("lc", row["lu"])),
                )
                for row in rows
            ]
            for entity_id, rows in states.items()
        }

    # La conversion se fait aussi hors de la boucle principale.
    loaded = await get_instance(hass).async_add_executor_job(read)
    hass.data[HISTORY_CACHE] = ((start, end), set(entity_ids), loaded)
    return loaded


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): "hanode/history",
        vol.Required("flow"): dict,
        vol.Required("start"): vol.Coerce(float),
        vol.Required("end"): vol.Coerce(float),
        # Instant précis à inclure parmi les images.
        vol.Optional("at"): vol.Coerce(float),
        # Nœuds à recalculer ; les autres sont déjà connus de l'éditeur.
        vol.Optional("only"): [str],
    }
)
@websocket_api.async_response
async def ws_history(hass, connection, msg) -> None:
    """Rejoue un brouillon sur une période passée. Une demande remplace la précédente."""
    replays: dict[int, asyncio.Task] = hass.data.setdefault(REPLAYS, {})
    key = id(connection)
    if previous := replays.get(key):
        previous.cancel()
    work = replays[key] = hass.async_create_task(
        _replay(hass, connection, msg), eager_start=False
    )
    try:
        await work
    except asyncio.CancelledError:
        if not work.cancelled():
            raise
        connection.send_error(msg["id"], "superseded", "Remplacé par une demande plus récente")
    finally:
        if replays.get(key) is work:
            del replays[key]


async def _replay(hass, connection, msg) -> None:
    flow: dict[str, Any] = msg["flow"]
    try:
        _manager(hass)
        graph = flow.get("graph") or {"nodes": [], "edges": []}
        engine.validate(graph, flow.get("platform"), strict=False)
        end = min(msg["end"], time.time())
        start = msg["start"]
        if not 0 < end - start <= MAX_HISTORY_SPAN:
            raise engine.GraphError("Période invalide (31 jours maximum)")
        automation = bool(engine.trigger_nodes(graph))
        # Une automatisation est toujours rejouée en entier : ses déclenchements en dépendent.
        if "only" in msg and not automation:
            graph = engine.subgraph(graph, set(msg["only"]))
        entity_ids = sorted(engine.watched_entities(graph))
        history = await _load_history(hass, entity_ids, start, end)

        step = (end - start) / (HISTORY_FRAMES - 1)
        frame_times = [start + index * step for index in range(HISTORY_FRAMES - 1)] + [end]
        if "at" in msg:
            frame_times.append(msg["at"])
        template_entities: set[str] = set()

        def make_context(now, get_state, state, current):
            ctx = build_context(
                hass,
                {"options": flow.get("options") or {}},
                state,
                current,
                seen_entities=template_entities,
            )
            ctx.now = now
            ctx.local_now = dt_util.as_local(dt_util.utc_from_timestamp(now))
            ctx.get_state = get_state
            return ctx

        fired: list[dict] | None = [] if automation else None
        frames = await engine.simulate(graph, history, start, end, frame_times, make_context, fired=fired)
    except (engine.GraphError, KeyError, TypeError, ValueError) as err:
        _send_error(connection, msg, err)
        return

    warnings = [f"Aucun historique pour {i}" for i in entity_ids if not history.get(i)]
    if template_entities:
        warnings.append("Les templates qui lisent states() utilisent les valeurs actuelles")
    connection.send_result(
        msg["id"],
        json_safe(
            {
                "start": start,
                "end": end,
                "frames": frames,
                "warnings": warnings,
                "nodes": [node["id"] for node in graph["nodes"]],
                # Déclenchements simulés d'une automatisation, avec les actions qu'ils auraient lancées.
                "fired": fired,
            }
        ),
    )
