"""Champs texte HANode."""

from __future__ import annotations

from typing import Any

from homeassistant.components.text import TextEntity

from .entity import HANodeEntity, setup_platform, short_text


async def async_setup_entry(hass, entry, async_add_entities) -> None:
    setup_platform(entry, "text", HANodeText, async_add_entities)


class HANodeText(HANodeEntity, TextEntity):
    def apply_platform_options(self, options: dict) -> None:
        self._attr_native_min = options.get("min_length") or 0
        self._attr_native_max = options.get("max_length") or 255

    def apply_value(self, value: Any) -> None:
        text = short_text(value)
        if text is not None and not self._attr_native_min <= len(text) <= self._attr_native_max:
            text = None
        self._attr_native_value = text

    async def async_set_value(self, value: str) -> None:
        # Une chaîne vide est une valeur valide pour un champ texte.
        self.runtime.command("trigger_set", value, self._context)
