"""Nombres réglables HANode."""

from __future__ import annotations

from typing import Any

from homeassistant.components.number import NumberDeviceClass, NumberEntity, NumberMode

from .engine.values import tidy, to_number
from .entity import HANodeEntity, setup_platform


async def async_setup_entry(hass, entry, async_add_entities) -> None:
    setup_platform(entry, "number", HANodeNumber, async_add_entities)


def _or(value, fallback):
    return fallback if value is None else value


class HANodeNumber(HANodeEntity, NumberEntity):
    def apply_platform_options(self, options: dict) -> None:
        device_class = options.get("device_class")
        self._attr_device_class = NumberDeviceClass(device_class) if device_class else None
        self._attr_native_unit_of_measurement = options.get("unit_of_measurement") or None
        self._attr_native_min_value = _or(options.get("min"), 0.0)
        self._attr_native_max_value = _or(options.get("max"), 100.0)
        self._attr_native_step = _or(options.get("step"), 1.0)
        self._attr_mode = NumberMode(options.get("mode") or "auto")

    def apply_value(self, value: Any) -> None:
        self._attr_native_value = tidy(to_number(value))

    async def async_set_native_value(self, value: float) -> None:
        self.runtime.command("trigger_set", tidy(value), self._context)
