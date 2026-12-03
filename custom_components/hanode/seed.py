"""Reprend l'historique pour les nœuds à cumul (intégrale, cumul des hausses) nouvellement créés."""

from __future__ import annotations

from datetime import datetime
import logging
import time

from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from . import engine
from .runtime import build_context
from .websocket_api import MAX_HISTORY_SPAN, _load_history

_LOGGER = logging.getLogger(__name__)


async def async_seed(hass: HomeAssistant, flow: dict, starts: dict[str, datetime]) -> dict[str, dict]:
    """Mémoire de chaque nœud de `starts` après rejeu depuis son début de période."""
    seeded: dict[str, dict] = {}
    end = time.time()
    for begin in set(starts.values()):
        wanted = {node_id for node_id, when in starts.items() if when == begin}
        start = max(begin.timestamp(), end - MAX_HISTORY_SPAN)
        if end - start < 1:
            continue
        graph = engine.subgraph(engine.flatten(flow["graph"]), wanted)
        try:
            history = await _load_history(hass, sorted(engine.referenced_entities(graph)), start, end)

            def make_context(now, get_state, state, current):
                ctx = build_context(hass, flow, state, current)
                ctx.now = now
                ctx.local_now = dt_util.as_local(dt_util.utc_from_timestamp(now))
                ctx.get_state = get_state
                return ctx

            memory: dict = {}
            await engine.simulate(graph, history, start, end, [end], make_context, memory)
        except Exception:  # noqa: BLE001 - sans historique, on part simplement de zéro
            _LOGGER.warning("%s : historique non repris", flow["name"], exc_info=True)
            continue
        seeded.update({node_id: memory[node_id] for node_id in wanted if node_id in memory})
    return seeded
