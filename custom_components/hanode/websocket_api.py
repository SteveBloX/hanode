"""API WebSocket utilisée par l'éditeur (réservée aux administrateurs)."""

from __future__ import annotations

import copy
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

from . import engine
from .const import DOMAIN, VERSION
from .entity import json_safe
from .manager import FlowManager
from .runtime import build_context


@callback
def async_register(hass: HomeAssistant) -> None:
    for command in (ws_info, ws_list, ws_save, ws_delete, ws_reset, ws_preview):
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
        },
    )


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
        runtime = manager.runtimes.get(flow.get("id") or "")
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
