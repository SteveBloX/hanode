"""Conversions de valeurs. `None` signifie « indisponible / inconnu »."""

from __future__ import annotations

import math
from typing import Any

UNAVAILABLE_STATES = {"unknown", "unavailable", "none", ""}
TRUE_STATES = {"on", "true", "yes", "1", "home", "open", "unlocked", "active", "playing"}
FALSE_STATES = {"off", "false", "no", "0", "not_home", "closed", "locked", "idle", "paused", "standby"}


def is_missing(value: Any) -> bool:
    if value is None:
        return True
    if isinstance(value, str):
        return value.strip().lower() in UNAVAILABLE_STATES
    if isinstance(value, float):
        return math.isnan(value) or math.isinf(value)
    return False


def to_number(value: Any) -> float | None:
    if isinstance(value, bool):
        return 1.0 if value else 0.0
    if isinstance(value, (int, float)):
        number = float(value)
    elif isinstance(value, str):
        text = value.strip().lower()
        if text in UNAVAILABLE_STATES:
            return None
        try:
            number = float(text.replace(",", "."))
        except ValueError:
            if text in TRUE_STATES:
                return 1.0
            if text in FALSE_STATES:
                return 0.0
            return None
    else:
        return None
    return None if math.isnan(number) or math.isinf(number) else number


def to_bool(value: Any) -> bool | None:
    if value is None:
        return None
    if isinstance(value, bool):
        return value
    if isinstance(value, (int, float)):
        return None if is_missing(value) else value != 0
    if isinstance(value, str):
        text = value.strip().lower()
        if text in TRUE_STATES:
            return True
        if text in FALSE_STATES:
            return False
        number = to_number(text)
        return None if number is None else number != 0
    if isinstance(value, list):
        return len(value) > 0
    return None


def tidy(number: float | None) -> float | int | None:
    """Supprime le bruit des flottants (0.1 + 0.2) et rend les entiers."""
    if number is None or math.isnan(number) or math.isinf(number):
        return None
    number = round(number, 10)
    if number == int(number) and abs(number) < 1e15:
        return int(number)
    return number


def to_text(value: Any) -> str | None:
    if value is None:
        return None
    if isinstance(value, bool):
        return "on" if value else "off"
    if isinstance(value, float):
        return str(tidy(value))
    if isinstance(value, list):
        return ", ".join(to_text(item) or "?" for item in value)
    return str(value)


def flatten(values: list[Any]) -> list[Any]:
    result: list[Any] = []
    for value in values:
        if isinstance(value, list):
            result.extend(flatten(value))
        else:
            result.append(value)
    return result


def parse_literal(raw: Any) -> Any:
    """Interprète une constante saisie à la main (nombre, booléen ou texte)."""
    if not isinstance(raw, str):
        return raw
    text = raw.strip()
    if text.lower() in ("true", "false"):
        return text.lower() == "true"
    try:
        return tidy(float(text))
    except ValueError:
        return raw
