"""Capteurs HANode."""

from __future__ import annotations

from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity, SensorStateClass
from homeassistant.util import dt as dt_util

from .engine.values import tidy, to_number
from .entity import HANodeEntity, setup_platform, short_text
from .subentity import SubSensor, refresh_precision, rounded


async def async_setup_entry(hass, entry, async_add_entities) -> None:
    setup_platform(entry, "sensor", HANodeSensor, async_add_entities, SubSensor)


class HANodeSensor(HANodeEntity, SensorEntity):
    def apply_platform_options(self, options: dict) -> None:
        device_class = options.get("device_class")
        state_class = options.get("state_class")
        self._attr_device_class = SensorDeviceClass(device_class) if device_class else None
        self._attr_state_class = SensorStateClass(state_class) if state_class else None
        self._attr_native_unit_of_measurement = options.get("unit_of_measurement") or None
        self._attr_suggested_display_precision = options.get("precision")
        refresh_precision(self)

    def apply_value(self, value: Any) -> None:
        self._attr_native_value = self._convert(value)

    def write_key(self, value: Any) -> Any:
        return rounded(self._convert(value), self.runtime.flow["options"].get("precision"))

    def _convert(self, value: Any) -> Any:
        if value is None:
            return None
        device_class = self._attr_device_class
        if device_class == SensorDeviceClass.TIMESTAMP:
            if isinstance(value, (int, float)):
                return dt_util.utc_from_timestamp(value)
            parsed = dt_util.parse_datetime(str(value))
            return dt_util.as_utc(parsed) if parsed else None
        if device_class == SensorDeviceClass.DATE:
            if isinstance(value, (int, float)):
                return dt_util.as_local(dt_util.utc_from_timestamp(value)).date()
            return dt_util.parse_date(str(value))
        numeric = (
            device_class is not None
            or self._attr_state_class is not None
            or self._attr_native_unit_of_measurement is not None
        )
        if numeric:
            return tidy(to_number(value))
        if isinstance(value, (int, float)) and not isinstance(value, bool):
            return value
        return short_text(value)
