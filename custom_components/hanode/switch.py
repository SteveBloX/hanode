"""Interrupteurs HANode."""

from __future__ import annotations

from typing import Any

from homeassistant.components.switch import SwitchDeviceClass, SwitchEntity

from .engine.values import to_bool
from .entity import HANodeEntity, setup_platform


async def async_setup_entry(hass, entry, async_add_entities) -> None:
    setup_platform(entry, "switch", HANodeSwitch, async_add_entities)


class HANodeSwitch(HANodeEntity, SwitchEntity):
    def apply_platform_options(self, options: dict) -> None:
        device_class = options.get("device_class")
        self._attr_device_class = SwitchDeviceClass(device_class) if device_class else None

    def apply_value(self, value: Any) -> None:
        # Sans état calculé ni commande passée, on considère l'interrupteur éteint.
        if value is None and not self.runtime.has_state_link():
            value = False
        self._attr_is_on = to_bool(value)

    async def async_turn_on(self, **kwargs: Any) -> None:
        self.runtime.command("trigger_on", True, self._context)

    async def async_turn_off(self, **kwargs: Any) -> None:
        self.runtime.command("trigger_off", False, self._context)
