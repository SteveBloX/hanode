"""Sous-entités : des valeurs d'un graphe publiées comme entités rattachées à une entité HANode."""

from __future__ import annotations

from typing import Any

from homeassistant.components.binary_sensor import BinarySensorEntity
from homeassistant.components.sensor import SensorEntity
from homeassistant.core import callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.entity import Entity

from .engine.values import tidy, to_bool, to_number
from .entity import WriteFilter, link_device, short_text
from .runtime import FlowRuntime, child_unique_id


def rounded(value: Any, precision: Any) -> Any:
    """La valeur telle qu'elle s'affiche : arrondie aux décimales choisies."""
    if precision is None or isinstance(value, bool) or not isinstance(value, (int, float)):
        return value
    return round(value, int(precision))


class SubEntity(WriteFilter, Entity):
    _attr_should_poll = False
    _attr_has_entity_name = False

    def __init__(self, runtime: FlowRuntime, spec: dict) -> None:
        self.runtime = runtime
        self.spec = spec
        self._attr_unique_id = child_unique_id(runtime.flow["id"], spec)
        # Une entité non exposée est masquée dès sa création.
        self._attr_entity_registry_visible_default = spec["expose"]
        self._attr_available = False
        self._configure()

    def _configure(self) -> None:
        self._attr_name = f"{self.runtime.flow['name']} – {self.spec['name']}"
        # Une sous-entité est sur l'appareil de son entité.
        link_device(self, self.runtime.hass, self.runtime.flow["options"].get("device_id"))
        self.configure_platform()

    def configure_platform(self) -> None:
        """Propriétés propres à chaque plateforme."""

    def apply_value(self, value: Any) -> None:
        """Convertit la valeur du graphe."""

    @callback
    def apply_spec(self, spec: dict) -> None:
        """Nom, unité et visibilité ont pu changer."""
        self.spec = spec
        self._configure()
        self.reset_writes()
        if self.hass is None or not self.entity_id:
            return
        registry = er.async_get(self.hass)
        if entry := registry.async_get(self.entity_id):
            changes: dict[str, Any] = {}
            if entry.original_name != self._attr_name:
                changes["original_name"] = self._attr_name
            wanted = None if spec["expose"] else er.RegistryEntryHider.INTEGRATION
            # Un choix fait à la main dans Home Assistant n'est pas écrasé.
            if entry.hidden_by in (None, er.RegistryEntryHider.INTEGRATION) and entry.hidden_by != wanted:
                changes["hidden_by"] = wanted
            if changes:
                registry.async_update_entity(self.entity_id, **changes)
        self.async_write_ha_state()

    def write_interval(self) -> float:
        return float(to_number(self.runtime.flow["options"].get("write_interval")) or 0.0)

    def republish(self, value: Any, available: bool, attributes: Any) -> None:
        self.publish(value, available)

    async def async_will_remove_from_hass(self) -> None:
        self.cancel_flush()

    @callback
    def publish(self, value: Any, available: bool) -> None:
        if not self.should_write(value, available, None):
            return
        self._attr_available = available
        try:
            self.apply_value(value)
        except Exception:  # noqa: BLE001 - valeur incompatible avec le type choisi
            self._attr_available = False
        if self.hass is not None and self.entity_id:
            self.async_write_ha_state()


def refresh_precision(entity: SensorEntity) -> None:
    """Applique tout de suite un nouveau nombre de décimales (sinon au prochain démarrage)."""
    if entity.hass is not None and entity.registry_entry is not None and hasattr(entity, "_update_suggested_precision"):
        entity._update_suggested_precision()  # noqa: SLF001 - pas d'API publique pour ça


class SubSensor(SubEntity, SensorEntity):
    def write_key(self, value: Any) -> Any:
        if value is None:
            return None
        number = to_number(value) if self.spec["unit"] else value
        return rounded(number, self.spec.get("precision"))

    def configure_platform(self) -> None:
        self._attr_native_unit_of_measurement = self.spec["unit"]
        self._attr_suggested_display_precision = self.spec.get("precision")
        refresh_precision(self)

    def apply_value(self, value: Any) -> None:
        if value is None:
            self._attr_native_value = None
        elif self.spec["unit"]:
            self._attr_native_value = tidy(to_number(value))
        elif isinstance(value, (int, float)) and not isinstance(value, bool):
            self._attr_native_value = value
        else:
            self._attr_native_value = short_text(value)


class SubBinarySensor(SubEntity, BinarySensorEntity):
    def apply_value(self, value: Any) -> None:
        self._attr_is_on = to_bool(value)
