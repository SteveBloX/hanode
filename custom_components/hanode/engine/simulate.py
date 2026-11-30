"""Rejoue un graphe sur une période passée, sans exécuter d'actions."""

from __future__ import annotations

import asyncio
from bisect import bisect_right
from collections.abc import Callable, Iterable
from typing import Any

from .base import EvalContext, StateInfo
from .graph import Plan, referenced_entities, result_of

# Résolution maximale : au plus ~20 000 évaluations par rejeu.
MAX_STEPS = 20000
YIELD_EVERY = 200

History = dict[str, list[tuple[float, StateInfo]]]
MakeContext = Callable[[float, Callable[[str], "StateInfo | None"], dict, Any], EvalContext]


def _numbers(outputs: dict, result: dict | None) -> Iterable[tuple[str, float]]:
    """Valeurs numériques à résumer : « nœud.sortie » et « result »."""
    for node_id, ports in outputs.items():
        for port_id, value in ports.items():
            if isinstance(value, (int, float)) and not isinstance(value, bool):
                yield f"{node_id}.{port_id}", value
    value = (result or {}).get("value")
    if isinstance(value, (int, float)) and not isinstance(value, bool):
        yield "result", value


async def simulate(
    graph: dict,
    history: History,
    start: float,
    end: float,
    frame_times: Iterable[float],
    make_context: MakeContext,
    memory: dict | None = None,
) -> list[dict]:
    """Retourne une image (valeurs des nœuds et des entités) à chaque instant demandé.

    `history` donne, par entité, ses états triés par instant. Les nœuds à mémoire
    repartent de zéro à `start` ; leur mémoire finale est laissée dans `memory`. Chaque image porte aussi, sous « ranges », la
    [moyenne, min, max] de chaque nombre depuis l'image précédente : les pics
    entre deux images restent visibles.
    """
    times = {entity_id: [when for when, _ in rows] for entity_id, rows in history.items()}
    changes = sorted({when for rows in times.values() for when in rows if start < when <= end})
    frames_due = sorted({t for t in frame_times if start <= t <= end})
    watched = sorted(referenced_entities(graph))
    plan = Plan(graph)
    min_step = max((end - start) / MAX_STEPS, 0.2)

    def state_at(entity_id: str, now: float) -> StateInfo | None:
        index = bisect_right(times.get(entity_id, []), now)
        return history[entity_id][index - 1][1] if index else None

    memory = {} if memory is None else memory
    current: Any = None
    frames: list[dict] = []
    now = start
    steps = 0
    next_frame = 0
    # Par valeur : [aire, durée, min, max] depuis la dernière image.
    bucket: dict[str, list[float]] = {}
    while True:
        ctx = make_context(now, lambda entity_id: state_at(entity_id, now), memory, current)
        outputs, errors = plan.evaluate(ctx)
        result = result_of(graph, outputs)
        if result and result["has_value"] and result.get("value") is not None:
            current = result["value"]

        while next_frame < len(frames_due) and frames_due[next_frame] <= now:
            states = {}
            for entity_id in watched:
                info = state_at(entity_id, now)
                if info is not None:
                    states[entity_id] = {
                        "state": info.state,
                        "unit": info.attributes.get("unit_of_measurement"),
                    }
            ranges = {key: [value] * 3 for key, value in _numbers(outputs, result)}
            for key, (area, duration, low, high) in bucket.items():
                ranges[key] = [area / duration, low, high]
            bucket = {}
            frames.append(
                {
                    "t": now,
                    "outputs": outputs,
                    "errors": errors,
                    "result": result,
                    "states": states,
                    "ranges": ranges,
                }
            )
            next_frame += 1
        if next_frame >= len(frames_due):
            return frames

        # Prochain instant utile : changement d'état, réveil demandé ou image.
        candidates = [t for t in (ctx.wake,) if t is not None]
        index = bisect_right(changes, now)
        if index < len(changes):
            candidates.append(changes[index])
        step = max(min(candidates), now + min_step) if candidates else frames_due[next_frame]
        following = min(step, frames_due[next_frame])
        for key, value in _numbers(outputs, result):
            entry = bucket.setdefault(key, [0.0, 0.0, value, value])
            entry[0] += value * (following - now)
            entry[1] += following - now
            entry[2] = min(entry[2], value)
            entry[3] = max(entry[3], value)
        now = following

        steps += 1
        if steps % YIELD_EVERY == 0:
            await asyncio.sleep(0)
