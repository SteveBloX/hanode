"""Logique, texte et conversions."""

from __future__ import annotations

import re

from .base import NodeError, node, param, port
from .values import flatten, parse_literal, tidy, to_bool, to_number, to_text

BOOL = "bool"
NUM = "number"

OPERATORS = [
    ("gt", "A > B"),
    ("ge", "A ≥ B"),
    ("lt", "A < B"),
    ("le", "A ≤ B"),
    ("eq", "A = B"),
    ("ne", "A ≠ B"),
]


def _literal(value):
    return parse_literal(value) if isinstance(value, str) else value


@node("compare", "logic", "Comparer", "Compare deux valeurs (nombres ou textes).",
      inputs=[port("a", "A", default=0), port("b", "B", default=0)],
      outputs=[port("result", "Résultat", BOOL)],
      params=[param("operator", "Opérateur", "select", "gt", options=OPERATORS)])
def _compare(ctx, run):
    a, b = run.inputs.get("a"), run.inputs.get("b")
    if a is None or b is None:
        return {"result": None}
    operator = run.config["operator"]
    a_num, b_num = to_number(a), to_number(b)
    numeric = a_num is not None and b_num is not None
    if operator in ("eq", "ne"):
        equal = a_num == b_num if numeric else to_text(a).strip().lower() == to_text(b).strip().lower()
        return {"result": equal if operator == "eq" else not equal}
    if not numeric:
        raise NodeError("Comparaison d'ordre sur des valeurs non numériques")
    return {"result": {"gt": a_num > b_num, "ge": a_num >= b_num,
                       "lt": a_num < b_num, "le": a_num <= b_num}[operator]}


@node("between", "logic", "Entre deux bornes", "Vrai si min ≤ X ≤ max.",
      inputs=[port("x", "X", NUM, default=0), port("min", "Min", NUM, default=0),
              port("max", "Max", NUM, default=100)],
      outputs=[port("result", "Résultat", BOOL)])
def _between(ctx, run):
    x, low, high = (to_number(run.inputs.get(k)) for k in ("x", "min", "max"))
    return {"result": None if None in (x, low, high) else low <= x <= high}


def _bools(run):
    return [to_bool(v) for v in flatten(run.variadic)]


@node("and", "logic", "ET", "Vrai si toutes les entrées sont vraies.",
      variadic=BOOL, outputs=[port("result", "Résultat", BOOL)])
def _and(ctx, run):
    values = _bools(run)
    if any(v is False for v in values):
        return {"result": False}
    return {"result": None if not values or None in values else True}


@node("or", "logic", "OU", "Vrai si au moins une entrée est vraie.",
      variadic=BOOL, outputs=[port("result", "Résultat", BOOL)])
def _or(ctx, run):
    values = _bools(run)
    if any(values):
        return {"result": True}
    return {"result": None if not values or None in values else False}


@node("xor", "logic", "OU exclusif", "Vrai si un nombre impair d'entrées est vrai.",
      variadic=BOOL, outputs=[port("result", "Résultat", BOOL)])
def _xor(ctx, run):
    values = _bools(run)
    if not values or None in values:
        return {"result": None}
    return {"result": sum(values) % 2 == 1}


@node("not", "logic", "NON", "Inverse un booléen.",
      inputs=[port("a", "A", BOOL)], outputs=[port("result", "Résultat", BOOL)])
def _not(ctx, run):
    value = to_bool(run.inputs.get("a"))
    return {"result": None if value is None else not value}


@node("if", "logic", "Si … alors … sinon", "Choisit une valeur selon une condition.",
      inputs=[port("condition", "Condition", BOOL), port("then", "Alors", default="1"),
              port("else", "Sinon", default="0")],
      outputs=[port("result", "Résultat")])
def _if(ctx, run):
    condition = to_bool(run.inputs.get("condition"))
    if condition is None:
        return {"result": None}
    key = "then" if condition else "else"
    value = run.inputs.get(key)
    return {"result": value if key in run.connected else _literal(value)}


@node("lookup", "logic", "Correspondance", "Traduit une valeur selon un tableau (selon le cas…).",
      inputs=[port("x", "Valeur")], outputs=[port("result", "Résultat")],
      params=[param("table", "Cas", "mapping", []),
              param("fallback", "Sinon", "text", "", help="Vide = indisponible")])
def _lookup(ctx, run):
    value = run.inputs.get("x")
    if value is not None:
        text = to_text(value).strip().lower()
        number = to_number(value)
        for row in run.config["table"]:
            key = str(row.get("key", "")).strip()
            if key.lower() == text or (number is not None and to_number(key) == number):
                return {"result": parse_literal(row.get("value", ""))}
    fallback = run.config["fallback"]
    return {"result": parse_literal(fallback) if fallback != "" else None}


@node("default", "logic", "Valeur de secours", "Remplace une valeur indisponible.",
      inputs=[port("x", "Valeur"), port("fallback", "Secours", default="0")],
      outputs=[port("result", "Résultat")])
def _default(ctx, run):
    value = run.inputs.get("x")
    if value is not None:
        return {"result": value}
    fallback = run.inputs.get("fallback")
    return {"result": fallback if "fallback" in run.connected else _literal(fallback)}


@node("is_available", "logic", "Est disponible", "Vrai si la valeur existe.",
      inputs=[port("x", "Valeur")], outputs=[port("result", "Résultat", BOOL)])
def _is_available(ctx, run):
    return {"result": run.inputs.get("x") is not None}


@node("to_number", "text", "En nombre", "Convertit en nombre (on = 1, off = 0).",
      inputs=[port("x", "Valeur")], outputs=[port("result", "Nombre", NUM)])
def _to_number(ctx, run):
    return {"result": tidy(to_number(run.inputs.get("x")))}


@node("to_bool", "text", "En booléen", "Convertit en vrai/faux (0, off, fermé = faux).",
      inputs=[port("x", "Valeur")], outputs=[port("result", "Booléen", BOOL)])
def _to_bool(ctx, run):
    return {"result": to_bool(run.inputs.get("x"))}


PLACEHOLDER = re.compile(r"\{([a-z])(?::\.(\d))?\}")


def _letters(run):
    return {chr(ord("a") + i): v for i, v in zip(run.indexes, run.variadic) if i < 26}


@node("format", "text", "Composer un texte", "Insère les entrées avec {a}, {b}… ({a:.1} = 1 décimale).",
      variadic="any", outputs=[port("result", "Texte", "text")],
      params=[param("template", "Modèle", "text", "{a}")])
def _format(ctx, run):
    variables = _letters(run)

    def replace(match):
        value = variables.get(match.group(1))
        if value is None:
            return "?"
        if match.group(2) is not None and (number := to_number(value)) is not None:
            return f"{number:.{match.group(2)}f}"
        return to_text(value)

    return {"result": PLACEHOLDER.sub(replace, run.config["template"])}


TEXT_OPERATIONS = [
    ("upper", "MAJUSCULES"),
    ("lower", "minuscules"),
    ("title", "Majuscule Initiale"),
    ("trim", "Retirer les espaces"),
    ("length", "Longueur"),
]


@node("text_transform", "text", "Transformer un texte", "Casse, espaces, longueur.",
      inputs=[port("x", "Texte", "text")], outputs=[port("result", "Résultat")],
      params=[param("operation", "Opération", "select", "upper", options=TEXT_OPERATIONS)])
def _text_transform(ctx, run):
    text = to_text(run.inputs.get("x"))
    if text is None:
        return {"result": None}
    operation = run.config["operation"]
    if operation == "length":
        return {"result": len(text)}
    func = {"upper": str.upper, "lower": str.lower, "title": str.title, "trim": str.strip}[operation]
    return {"result": func(text)}


@node("text_contains", "text", "Contient", "Vrai si le texte contient la recherche.",
      inputs=[port("x", "Texte", "text"), port("search", "Recherche", "text", default="")],
      outputs=[port("result", "Résultat", BOOL)])
def _text_contains(ctx, run):
    text, search = to_text(run.inputs.get("x")), to_text(run.inputs.get("search"))
    if text is None or search is None:
        return {"result": None}
    return {"result": search.lower() in text.lower()}


@node("jinja", "text", "Expression Jinja", "Template Home Assistant ; les entrées sont a, b, c…",
      variadic="any", outputs=[port("result", "Résultat")],
      params=[param("template", "Template", "textarea", "{{ a }}")])
def _jinja(ctx, run):
    if ctx.render_template is None:
        raise NodeError("Templates indisponibles")
    try:
        result = ctx.render_template(run.config["template"], _letters(run))
    except Exception as err:  # noqa: BLE001 - l'erreur est montrée à l'utilisateur
        raise NodeError(str(err)) from None
    if isinstance(result, str):
        result = result.strip()
        return {"result": None if result.lower() in ("", "none", "unknown", "unavailable") else parse_literal(result)}
    if isinstance(result, (tuple, set)):
        result = list(result)
    return {"result": result}
