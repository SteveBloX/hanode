"""Déclencheurs d'automatisation.

Ces nœuds n'ont qu'une sortie d'action. Leur configuration est lue par
`automation.TriggerTracker` ; leur évaluation ne sert qu'à signaler une
configuration incomplète sur le nœud, dans l'éditeur.
"""

from __future__ import annotations

import re
from typing import Any

from .base import AUTOMATION, NodeError, node, param, port
from .values import to_bool, to_number, to_text

ALL_DAYS = [1, 2, 3, 4, 5, 6, 7]
TRIGGER_TYPES = ("when_state", "when_number", "when_time", "when_true")

# Un seul nœud d'action en sortie, sans libellé.
THEN = [port("exec", "Alors", "exec", kind="exec")]

HOLD = param(
    "duration",
    "Pendant au moins (s)",
    "number",
    0,
    help="0 = tout de suite ; sinon l'état doit durer sans interruption",
)


def parse_clock(text: Any) -> int:
    """« 12:00:30 », « 12h30 » ou « 7:05 » → secondes depuis minuit."""
    match = re.fullmatch(r"\s*(\d{1,2})[:h](\d{2})(?::(\d{2}))?\s*", str(text))
    if not match or int(match[1]) > 23 or int(match[2]) > 59 or int(match[3] or 0) > 59:
        raise NodeError(f"Heure invalide : {text!r}")
    return int(match[1]) * 3600 + int(match[2]) * 60 + int(match[3] or 0)


def _hold(config: dict) -> float:
    seconds = to_number(config.get("duration"))
    if seconds is None or seconds < 0:
        raise NodeError("La durée doit être un nombre positif")
    return seconds


def _entity(config: dict) -> str:
    if not config.get("entity_id"):
        raise NodeError("Choisissez une entité")
    return config["entity_id"]


def _bound(value: Any) -> float | None:
    if value in (None, ""):
        return None
    number = to_number(value)
    if number is None:
        raise NodeError(f"Seuil invalide : {value!r}")
    return number


def _text(value: Any) -> str | None:
    text = to_text(value)
    return text.strip() if text and text.strip() else None


def parse(type_: str, config: dict) -> dict[str, Any]:
    """Configuration validée d'un déclencheur. Lève NodeError si elle est incomplète."""
    if type_ == "when_state":
        return {
            "entity_id": _entity(config),
            "attribute": config.get("attribute") or None,
            "from": _text(config.get("from_state")),
            "to": _text(config.get("to_state")),
            "hold": _hold(config),
        }
    if type_ == "when_number":
        above, below = _bound(config.get("above")), _bound(config.get("below"))
        if above is None and below is None:
            raise NodeError("Renseignez « Au-dessus de » ou « En dessous de »")
        if above is not None and below is not None and above >= below:
            raise NodeError("« Au-dessus de » doit être inférieur à « En dessous de »")
        return {
            "entity_id": _entity(config),
            "attribute": config.get("attribute") or None,
            "above": above,
            "below": below,
            "hold": _hold(config),
        }
    if type_ == "when_time":
        days = [int(day) for day in config.get("days") or []]
        if not days:
            raise NodeError("Choisissez au moins un jour")
        return {"at": parse_clock(config.get("time")), "days": days}
    return {"hold": _hold(config)}


def _register(type_, label, description, params, *, inputs=()):
    @node(
        type_,
        "event",
        label,
        description,
        inputs=list(inputs),
        outputs=THEN,
        params=params,
        platforms=[AUTOMATION],
    )
    def evaluate(ctx, run):
        parse(type_, run.config)
        if type_ == "when_true":
            return {"_active": to_bool(run.inputs.get("condition"))}
        return {}


_register(
    "when_state",
    "Changement d'état",
    "Se déclenche quand l'état (ou un attribut) d'une entité change.",
    [
        param("entity_id", "Entité", "entity", ""),
        param("attribute", "Attribut", "attribute", "", help="Vide = état de l'entité"),
        param("from_state", "Depuis", "text", "", help="Vide = n'importe quelle valeur"),
        param("to_state", "Vers", "text", "", help="Vide = n'importe quelle valeur"),
        HOLD,
    ],
)
_register(
    "when_number",
    "Seuil franchi",
    "Se déclenche quand une valeur passe au-dessus ou en dessous d'un seuil (une fois par franchissement).",
    [
        param("entity_id", "Entité", "entity", ""),
        param("attribute", "Attribut", "attribute", "", help="Vide = état de l'entité"),
        param("above", "Au-dessus de", "number", None),
        param("below", "En dessous de", "number", None),
        HOLD,
    ],
)
_register(
    "when_time",
    "À une heure",
    "Se déclenche chaque jour choisi à l'heure donnée (secondes possibles).",
    [
        param("time", "Heure", "time_seconds", "12:00:00"),
        param("days", "Jours", "days", ALL_DAYS),
    ],
)
_register(
    "when_true",
    "Condition vraie",
    "Se déclenche quand le signal branché passe de faux à vrai : à vous de le calculer.",
    [HOLD],
    inputs=[port("condition", "Condition", "bool")],
)
