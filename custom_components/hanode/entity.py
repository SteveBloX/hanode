"""Base commune des entités HANode."""

from __future__ import annotations

from collections.abc import Callable
import json
import time
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.entity import Entity
from homeassistant.helpers.event import async_call_later

from .const import DOMAIN
from .engine.values import to_number, to_text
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


def link_device(entity: Entity, hass: HomeAssistant, device_id: str | None) -> None:
    """Rattache l'entité à un appareil existant (ou la détache).

    Avant son ajout, l'appareil est posé sur l'entité ; une fois ajoutée, on met
    à jour le registre, qui prévient l'entité.
    """
    if device_id and dr.async_get(hass).async_get(device_id) is None:
        device_id = None
    if entity.hass is None or not entity.entity_id:
        entity.device_entry = dr.async_get(hass).async_get(device_id) if device_id else None
        return
    registry = er.async_get(hass)
    if (entry := registry.async_get(entity.entity_id)) and entry.device_id != device_id:
        registry.async_update_entity(entity.entity_id, device_id=device_id)


class WriteFilter:
    """N'écrit l'état que si ce qui s'affiche change, et au plus une fois par intervalle.

    Moins d'écritures, c'est moins de lignes pour l'historique de Home Assistant
    (la carte SD s'use moins) et moins de travail pour le processeur.
    """

    _written: tuple | None = None
    _written_at: float = 0.0
    _pending: tuple | None = None
    _flush: Callable[[], None] | None = None

    def write_key(self, value: Any) -> Any:
        """Valeur comparée d'une écriture à l'autre (arrondie aux décimales affichées)."""
        return value

    def write_interval(self) -> float:
        return 0.0

    def reset_writes(self) -> None:
        """Un réglage a changé : la prochaine valeur s'écrit quoi qu'il arrive."""
        self._written = None
        self.cancel_flush()

    def cancel_flush(self) -> None:
        if self._flush is not None:
            self._flush()
            self._flush = None
        self._pending = None

    def should_write(self, value: Any, available: bool, attributes: Any) -> bool:
        try:
            shown = self.write_key(value)
        except Exception:  # noqa: BLE001 - la conversion signalera l'erreur elle-même
            shown = value
        key = (shown, available, json.dumps(attributes, sort_keys=True, default=str))
        if self.hass is None:
            return True
        if key == self._written:
            self.cancel_flush()
            return False
        now = time.monotonic()
        interval = self.write_interval()
        if interval > 0 and self._written is not None and available == self._written[1] and now - self._written_at < interval:
            # Trop tôt : on écrira la dernière valeur à la fin de l'intervalle.
            self._pending = (value, available, attributes)
            if self._flush is None:
                self._flush = async_call_later(self.hass, interval - (now - self._written_at), self._flush_pending)
            return False
        self.cancel_flush()
        self._written, self._written_at = key, now
        return True

    @callback
    def _flush_pending(self, _now: Any) -> None:
        self._flush = None
        if self._pending is not None:
            pending, self._pending = self._pending, None
            self.republish(*pending)

    def republish(self, value: Any, available: bool, attributes: Any) -> None:
        """Écriture différée ; propre à chaque classe."""


class HANodeEntity(WriteFilter, Entity):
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
        link_device(self, self.runtime.hass, options.get("device_id"))
        self.apply_platform_options(options)

    def apply_platform_options(self, options: dict) -> None:
        """Propriétés propres à chaque plateforme."""

    def apply_value(self, value: Any) -> None:
        """Convertit le résultat du graphe vers la plateforme."""

    @callback
    def apply(self, flow: dict) -> None:
        self._apply_options(flow)
        self.reset_writes()

    def write_interval(self) -> float:
        return float(to_number(self.runtime.flow["options"].get("write_interval")) or 0.0)

    def republish(self, value: Any, available: bool, attributes: Any) -> None:
        self.publish(value, available, attributes)

    @callback
    def publish(self, value: Any, available: bool, attributes: dict) -> None:
        if not self.should_write(value, available, attributes):
            return
        self._attr_available = available
        self._attr_extra_state_attributes = json_safe(attributes)
        self.apply_value(value)
        self.async_write_ha_state()

    async def async_added_to_hass(self) -> None:
        self.runtime.start(self)

    async def async_will_remove_from_hass(self) -> None:
        self.cancel_flush()
        self.runtime.stop()
