"""Base commune des entités HANode."""

from __future__ import annotations

from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity import Entity

from .const import DOMAIN
from .engine.values import to_text
from .runtime import FlowRuntime


def setup_platform(entry: ConfigEntry, platform: str, cls: type, async_add_entities, child_cls: type | None = None) -> None:
    entry.runtime_data.register_platform(platform, cls, async_add_entities, child_cls)


def json_safe(value: Any) -> Any:
    if value is None or isinstance(value, (bool, int, float, str)):
        return value
    if isinstance(value, (list, tuple, set)):
        return [json_safe(item) for item in value]
    if isinstance(value, dict):
        return {str(k): json_safe(v) for k, v in value.items()}
    return str(value)


def short_text(value: Any) -> str | None:
    """Un état Home Assistant est limité à 255 caractères."""
    text = to_text(value)
    return None if text is None else text[:255]


class HANodeEntity(Entity):
    _attr_should_poll = False
    _attr_has_entity_name = False

    def __init__(self, runtime: FlowRuntime) -> None:
        self.runtime = runtime
        self._attr_unique_id = f"{DOMAIN}_{runtime.flow['id']}"
        self._apply_options(runtime.flow)

    def _apply_options(self, flow: dict) -> None:
        options = flow["options"]
        self._attr_name = flow["name"]
        self._attr_icon = options.get("icon") or None
        self.apply_platform_options(options)

    def apply_platform_options(self, options: dict) -> None:
        """Propriétés propres à chaque plateforme."""

    def apply_value(self, value: Any) -> None:
        """Convertit le résultat du graphe vers la plateforme."""

    @callback
    def apply(self, flow: dict) -> None:
        self._apply_options(flow)

    @callback
    def publish(self, value: Any, available: bool, attributes: dict) -> None:
        self._attr_available = available
        self._attr_extra_state_attributes = json_safe(attributes)
        self.apply_value(value)
        self.async_write_ha_state()

    async def async_added_to_hass(self) -> None:
        self.runtime.start(self)

    async def async_will_remove_from_hass(self) -> None:
        self.runtime.stop()
