"""Capteurs binaires HANode."""

from __future__ import annotations

from typing import Any

from homeassistant.components.binary_sensor import BinarySensorDeviceClass, BinarySensorEntity

from .engine.values import to_bool
from .entity import HANodeEntity, setup_platform
from .subentity import SubBinarySensor


async def async_setup_entry(hass, entry, async_add_entities) -> None:
    setup_platform(entry, "binary_sensor", HANodeBinarySensor, async_add_entities, SubBinarySensor)


class HANodeBinarySensor(HANodeEntity, BinarySensorEntity):
    def apply_platform_options(self, options: dict) -> None:
        device_class = options.get("device_class")
        self._attr_device_class = BinarySensorDeviceClass(device_class) if device_class else None

    def apply_value(self, value: Any) -> None:
        self._attr_is_on = to_bool(value)
