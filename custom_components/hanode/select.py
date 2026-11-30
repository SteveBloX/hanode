"""Listes déroulantes HANode."""

from __future__ import annotations

from typing import Any

from homeassistant.components.select import SelectEntity

from .engine.values import to_text
from .entity import HANodeEntity, setup_platform


async def async_setup_entry(hass, entry, async_add_entities) -> None:
    setup_platform(entry, "select", HANodeSelect, async_add_entities)


class HANodeSelect(HANodeEntity, SelectEntity):
    def apply_platform_options(self, options: dict) -> None:
        self._attr_options = [o for o in options.get("options") or [] if o.strip()]

    def apply_value(self, value: Any) -> None:
        text = to_text(value)
        self._attr_current_option = text if text in self._attr_options else None

    async def async_select_option(self, option: str) -> None:
        self.runtime.command("trigger_set", option, self._context)
