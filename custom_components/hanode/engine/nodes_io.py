"""Entrées, constantes et sortie."""

from __future__ import annotations

from .base import COMMANDABLE, STATEFUL_PLATFORMS, node, param, port
from .values import is_missing, parse_literal, tidy, to_bool, to_number


def _read(ctx, entity_id: str, attribute: str | None):
    info = ctx.get_state(entity_id) if entity_id else None
    if info is None:
        return None
    if attribute:
        value = info.attributes.get(attribute)
        if isinstance(value, tuple):
            return list(value)
        if value is not None and not isinstance(value, (bool, int, float, str, list)):
            return str(value)
        return value
    return None if is_missing(info.state) else parse_state(info.state)


def parse_state(state: str):
    """Les états sont des chaînes : on rend un nombre quand c'en est un."""
    try:
        number = float(state)
    except ValueError:
        return state
    result = tidy(number)
    return state if result is None else result


@node(
    "entity",
    "input",
    "Entité",
    "Lit l'état ou un attribut d'une entité.",
    outputs=[port("value", "Valeur")],
    params=[
        param("entity_id", "Entité", "entity", ""),
        param("attribute", "Attribut", "attribute", "", help="Vide = état de l'entité"),
    ],
)
def _entity(ctx, run):
    return {"value": _read(ctx, run.config["entity_id"], run.config["attribute"])}


@node(
    "entities",
    "input",
    "Plusieurs entités",
    "Lit une liste d'entités, à brancher sur une agrégation (somme, moyenne…).",
    outputs=[port("values", "Liste", "list"), port("count", "Nombre", "number")],
    params=[param("entity_ids", "Entités", "entities", [])],
)
def _entities(ctx, run):
    values = [_read(ctx, entity_id, None) for entity_id in run.config["entity_ids"]]
    return {"values": values, "count": len(values)}


@node(
    "entity_info",
    "input",
    "Infos d'entité",
    "Disponibilité et ancienneté du dernier changement d'état.",
    outputs=[
        port("available", "Disponible", "bool"),
        port("age", "Inchangée depuis (s)", "number"),
    ],
    params=[param("entity_id", "Entité", "entity", "")],
)
def _entity_info(ctx, run):
    info = ctx.get_state(run.config["entity_id"]) if run.config["entity_id"] else None
    ctx.tick()
    if info is None:
        return {"available": False, "age": None}
    return {
        "available": not is_missing(info.state),
        "age": tidy(round(max(0.0, ctx.now - info.last_changed), 1)),
    }


@node(
    "number_constant",
    "input",
    "Nombre",
    "Une valeur numérique fixe.",
    outputs=[port("value", "Valeur", "number")],
    params=[param("value", "Valeur", "number", 0)],
)
def _number(ctx, run):
    return {"value": tidy(to_number(run.config["value"]))}


@node(
    "text_constant",
    "input",
    "Texte",
    "Un texte fixe.",
    outputs=[port("value", "Valeur", "text")],
    params=[param("value", "Texte", "text", "")],
)
def _text(ctx, run):
    return {"value": run.config["value"]}


@node(
    "bool_constant",
    "input",
    "Vrai / Faux",
    "Un booléen fixe.",
    outputs=[port("value", "Valeur", "bool")],
    params=[param("value", "Activé", "boolean", True)],
)
def _bool(ctx, run):
    return {"value": bool(run.config["value"])}


@node(
    "clock",
    "input",
    "Date et heure",
    "L'instant présent, mis à jour périodiquement.",
    outputs=[
        port("timestamp", "Horodatage", "number"),
        port("time", "Heure HH:MM", "text"),
        port("hours", "Heure décimale", "number"),
        port("weekday", "Jour (1 = lundi)", "number"),
        port("day", "Jour du mois", "number"),
        port("month", "Mois", "number"),
    ],
)
def _clock(ctx, run):
    now = ctx.local_now
    # Réveil à la minute suivante.
    ctx.wake_at(ctx.now + 60 - now.second + 0.05)
    return {
        "timestamp": int(ctx.now),
        "time": now.strftime("%H:%M"),
        "hours": tidy(round(now.hour + now.minute / 60, 4)),
        "weekday": now.isoweekday(),
        "day": now.day,
        "month": now.month,
    }


@node(
    "current_value",
    "input",
    "Valeur actuelle",
    "La valeur de l'entité créée, avant ce calcul (pour boucler ou conserver).",
    outputs=[port("value", "Valeur")],
    params=[param("initial", "Valeur initiale", "text", "0")],
)
def _current(ctx, run):
    value = ctx.current_value
    return {"value": parse_literal(run.config["initial"]) if value is None else value}


@node(
    "output",
    "output",
    "Sortie de l'entité",
    "La valeur publiée par l'entité. Les entrées supplémentaires deviennent des attributs.",
    inputs=[
        port("value", "État"),
        port("available", "Disponible", "bool", optional=True),
    ],
    params=[
        param(
            "attributes",
            "Attributs",
            "ports",
            [],
            help="Chaque nom ajoute une entrée publiée en attribut",
        )
    ],
    platforms=STATEFUL_PLATFORMS,
)
def _output(ctx, run):
    available = run.inputs.get("available")
    return {
        "value": run.inputs.get("value"),
        "available": True if available is None else bool(to_bool(available)),
        "attributes": {
            name: run.inputs.get(f"attr:{name}") for name in run.config["attributes"] if name
        },
    }


@node(
    "trigger_on",
    "event",
    "Quand on allume",
    "Se déclenche à l'activation de l'interrupteur.",
    outputs=[port("exec", "Alors", "exec", kind="exec")],
    platforms=["switch"],
)
def _trigger_on(ctx, run):
    return {}


@node(
    "trigger_off",
    "event",
    "Quand on éteint",
    "Se déclenche à la désactivation de l'interrupteur.",
    outputs=[port("exec", "Alors", "exec", kind="exec")],
    platforms=["switch"],
)
def _trigger_off(ctx, run):
    return {}


@node(
    "trigger_press",
    "event",
    "Quand on appuie",
    "Se déclenche à l'appui sur le bouton.",
    outputs=[port("exec", "Alors", "exec", kind="exec")],
    platforms=["button"],
)
def _trigger_press(ctx, run):
    return {}


@node(
    "trigger_set",
    "event",
    "Quand la valeur est choisie",
    "Se déclenche quand l'utilisateur change la valeur de l'entité.",
    outputs=[port("exec", "Alors", "exec", kind="exec"), port("value", "Valeur choisie")],
    platforms=[p for p in COMMANDABLE if p in ("number", "select", "text")],
)
def _trigger_set(ctx, run):
    return {"value": ctx.command_value if ctx.command_value is not None else ctx.current_value}
