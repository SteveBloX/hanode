"""Plages horaires et tarif EDF Tempo."""

from __future__ import annotations

import re
import unicodedata

from .base import NodeError, node, param, port
from .values import to_number, to_text

ALL_DAYS = [1, 2, 3, 4, 5, 6, 7]


def _minutes(text: str) -> int:
    match = re.fullmatch(r"\s*(\d{1,2})[:h](\d{2})(?::\d{2})?\s*", str(text))
    if not match or int(match[1]) > 23 or int(match[2]) > 59:
        raise NodeError(f"Heure invalide : {text!r}")
    return int(match[1]) * 60 + int(match[2])


def _within(minute: int, start: int, end: int) -> bool:
    """`end` exclu ; la plage peut passer minuit. Début = fin : toute la journée."""
    if start < end:
        return start <= minute < end
    return minute >= start or minute < end


def _wake_next_minute(ctx) -> None:
    ctx.wake_at(ctx.now + 60 - ctx.local_now.second + 0.05)


@node(
    "time_range",
    "schedule",
    "Plage horaire",
    "Vrai entre deux heures (la plage peut passer minuit), les jours choisis.",
    outputs=[
        port("active", "Dans la plage", "bool"),
        port("remaining", "Minutes restantes", "number"),
    ],
    params=[
        param("start", "Début", "time", "22:00"),
        param("end", "Fin", "time", "06:00"),
        param("days", "Jours", "days", ALL_DAYS, help="Jour où la plage commence"),
    ],
)
def _time_range(ctx, run):
    start, end = _minutes(run.config["start"]), _minutes(run.config["end"])
    now = ctx.local_now
    minute = now.hour * 60 + now.minute
    _wake_next_minute(ctx)
    day = now.isoweekday()
    # Après minuit, la plage en cours a commencé la veille.
    if start >= end and minute < end:
        day = 7 if day == 1 else day - 1
    active = _within(minute, start, end) and day in run.config["days"]
    return {"active": active, "remaining": ((end - minute) % 1440 or 1440) if active else 0}


COLORS = {"blue": "Bleu", "white": "Blanc", "red": "Rouge"}


def _read_color(value) -> tuple[str | None, bool | None]:
    """Couleur et, si la valeur le précise, heures creuses.

    Accepte « Bleu », « blue », « Rouge 🔴 », « HP BLANC » ou les codes du
    compteur Linky (HPJB, HCJW, HPJR…).
    """
    text = to_text(value)
    if text is None:
        return None, None
    text = unicodedata.normalize("NFD", text).encode("ascii", "ignore").decode().lower().strip()
    words = set(re.findall(r"[a-z]+", text))
    offpeak = None
    if code := re.search(r"\bh([pc])j([bwr])\b", text):
        color = {"b": "blue", "w": "white", "r": "red"}[code[2]]
        return color, code[1] == "c"
    if words & {"hc", "creuses"}:
        offpeak = True
    elif words & {"hp", "pleines"}:
        offpeak = False
    for color, names in (("blue", {"bleu", "blue"}), ("white", {"blanc", "white"}), ("red", {"rouge", "red"})):
        if words & names:
            return color, offpeak
    return None, offpeak


@node(
    "tempo",
    "schedule",
    "Tempo EDF",
    "Couleur du jour, heures creuses et prix en cours à partir de la couleur Tempo.",
    inputs=[port("color", "Couleur actuelle", "text"), port("tomorrow", "Couleur demain", "text", optional=True)],
    outputs=[
        port("price", "Prix en cours", "number"),
        port("price_hc", "Prix HC du jour", "number"),
        port("price_hp", "Prix HP du jour", "number"),
        port("color", "Couleur", "text"),
        port("offpeak", "Heures creuses", "bool"),
        port("period", "Période", "text"),
        port("is_blue", "Jour bleu", "bool"),
        port("is_white", "Jour blanc", "bool"),
        port("is_red", "Jour rouge", "bool"),
        port("tomorrow_color", "Couleur demain", "text"),
        port("tomorrow_blue", "Demain bleu", "bool"),
        port("tomorrow_white", "Demain blanc", "bool"),
        port("tomorrow_red", "Demain rouge", "bool"),
    ],
    params=[
        param("offpeak_start", "Début des heures creuses", "time", "22:00", shared="tempo"),
        param("offpeak_end", "Fin des heures creuses", "time", "06:00", shared="tempo"),
        param("blue_hc", "Prix bleu HC (€/kWh)", "number", shared="tempo"),
        param("blue_hp", "Prix bleu HP (€/kWh)", "number", shared="tempo"),
        param("white_hc", "Prix blanc HC (€/kWh)", "number", shared="tempo"),
        param("white_hp", "Prix blanc HP (€/kWh)", "number", shared="tempo"),
        param("red_hc", "Prix rouge HC (€/kWh)", "number", shared="tempo"),
        param("red_hp", "Prix rouge HP (€/kWh)", "number", shared="tempo"),
    ],
)
def _tempo(ctx, run):
    color, offpeak = _read_color(run.inputs.get("color"))
    tomorrow = _read_color(run.inputs.get("tomorrow"))[0]
    if offpeak is None:
        now = ctx.local_now
        offpeak = _within(
            now.hour * 60 + now.minute,
            _minutes(run.config["offpeak_start"]),
            _minutes(run.config["offpeak_end"]),
        )
        _wake_next_minute(ctx)
    hc, hp = (to_number(run.config[f"{color}_{p}"]) if color else None for p in ("hc", "hp"))
    name = COLORS.get(color)
    return {
        "price": hc if offpeak else hp,
        "price_hc": hc,
        "price_hp": hp,
        "color": name,
        "offpeak": offpeak,
        "period": f"{'HC' if offpeak else 'HP'} {name}" if name else None,
        **{f"is_{key}": None if color is None else color == key for key in COLORS},
        "tomorrow_color": COLORS.get(tomorrow),
        **{f"tomorrow_{key}": None if tomorrow is None else tomorrow == key for key in COLORS},
    }
