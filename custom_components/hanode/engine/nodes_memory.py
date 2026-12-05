"""Nœuds qui gardent un état dans le temps : durée minimale, valeur à une heure."""

from __future__ import annotations

from datetime import timedelta

from .base import node, param, port
from .nodes_schedule import _minutes
from .values import is_missing, to_bool, to_number

BOOL, NUM = "bool", "number"


@node(
    "min_duration",
    "time",
    "Durée minimale",
    "Suit la condition, mais garde chaque état un temps minimum (protège un relais des allumages à répétition).",
    inputs=[port("signal", "Condition", BOOL)],
    outputs=[port("result", "Résultat", BOOL), port("remaining", "Verrou restant (s)", NUM)],
    params=[
        param("min_on", "Reste vrai au moins (s)", "number", 300),
        param("min_off", "Reste faux au moins (s)", "number", 300),
    ],
)
def _min_duration(ctx, run):
    state = run.state
    signal = to_bool(run.inputs.get("signal"))
    out, since = state.get("out"), state.get("since")
    if out is None:
        if signal is None:
            return {"result": None, "remaining": 0}
        # Au départ, rien n'est verrouillé.
        out, since = signal, ctx.now - 1e9
    hold = max(0.0, to_number(run.config["min_on" if out else "min_off"]) or 0.0)
    remaining = max(0.0, since + hold - ctx.now)
    if signal is not None and signal != out:
        if remaining <= 0:
            out, since = signal, ctx.now
            hold = max(0.0, to_number(run.config["min_on" if out else "min_off"]) or 0.0)
            remaining = hold
        else:
            # Réveil à la fin du verrou, pour basculer même sans nouveau changement.
            ctx.wake_at(since + hold)
    state.update(out=out, since=since)
    return {"result": out, "remaining": round(remaining)}


@node(
    "value_at",
    "time",
    "Valeur à une heure",
    "Mémorise la valeur à une heure précise chaque jour. 00:00 donne la valeur de la veille en fin de journée.",
    inputs=[port("x", "Valeur")],
    outputs=[port("value", "Valeur mémorisée"), port("age", "Mémorisée il y a (h)", NUM)],
    params=[
        param("time", "Heure", "time", "00:00"),
        param(
            "history",
            "Reprendre l'historique à la création",
            "boolean",
            True,
            help="Retrouve dans l'historique la valeur de la dernière heure passée.",
        ),
    ],
)
def _value_at(ctx, run):
    state = run.state
    x = run.inputs.get("x")
    now = ctx.local_now
    minute = _minutes(run.config["time"])
    latest = now.replace(hour=minute // 60, minute=minute % 60, second=0, microsecond=0)
    if latest > now:
        latest -= timedelta(days=1)
    last_time = state.get("last_time")
    if last_time is not None and last_time < latest.timestamp() <= ctx.now:
        # L'heure vient d'être franchie : on garde la valeur qui avait cours juste avant.
        captured = state.get("last") if "last" in state else x
        state["value"] = captured
        state["at"] = latest.timestamp()
    if x is not None and not is_missing(x):
        state["last"] = x
    state["last_time"] = ctx.now
    ctx.wake_at((latest + timedelta(days=1)).timestamp() + 0.5)
    at = state.get("at")
    return {
        "value": state.get("value"),
        "age": None if at is None else round((ctx.now - at) / 3600, 2),
    }
