"""HANode : des entités Home Assistant construites avec un éditeur à nœuds."""

from __future__ import annotations

from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv

from . import engine, websocket_api
from .const import DOMAIN, PANEL_URL, STATIC_URL, VERSION
from .manager import FlowManager

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
PLATFORMS = [Platform(platform) for platform in engine.PLATFORMS]
FRONTEND = Path(__file__).parent / "frontend"


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    websocket_api.async_register(hass)
    await hass.http.async_register_static_paths(
        [StaticPathConfig(STATIC_URL, str(FRONTEND), cache_headers=False)]
    )
    return True


def _bundle_stamp() -> str:
    bundle = FRONTEND / "hanode-panel.js"
    return f"{VERSION}-{int(bundle.stat().st_mtime)}" if bundle.exists() else VERSION


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    manager = FlowManager(hass, entry.entry_id)
    await manager.async_load()
    entry.runtime_data = manager
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

    stamp = await hass.async_add_executor_job(_bundle_stamp)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL,
        webcomponent_name="hanode-panel",
        module_url=f"{STATIC_URL}/hanode-panel.js?v={stamp}",
        sidebar_title="HANode",
        sidebar_icon="mdi:graph-outline",
        require_admin=True,
        embed_iframe=True,
        config={},
    )
    manager.start_automations()
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        await entry.runtime_data.async_unload()
        frontend.async_remove_panel(hass, PANEL_URL)
    return unloaded
