"""Boutons HANode."""

from __future__ import annotations

from typing import Any

from homeassistant.components.button import ButtonDeviceClass, ButtonEntity

from .entity import HANodeEntity, json_safe, setup_platform


async def async_setup_entry(hass, entry, async_add_entities) -> None:
    setup_platform(entry, "button", HANodeButton, async_add_entities)


class HANodeButton(HANodeEntity, ButtonEntity):
    def apply_platform_options(self, options: dict) -> None:
        device_class = options.get("device_class")
        self._attr_device_class = ButtonDeviceClass(device_class) if device_class else None

    def publish(self, value: Any, available: bool, attributes: dict) -> None:
        # L'état d'un bouton est la date du dernier appui : n'écrire que si besoin.
        attributes = json_safe(attributes)
        if (
            self.hass.states.get(self.entity_id) is not None
            and attributes == getattr(self, "_attr_extra_state_attributes", None)
            and available == self._attr_available
        ):
            return
        self._attr_available = available
        self._attr_extra_state_attributes = attributes
        self.async_write_ha_state()

    def apply(self, flow: dict) -> None:
        super().apply(flow)
        self.async_write_ha_state()

    async def async_press(self) -> None:
        self.runtime.command("trigger_press", None, self._context)
