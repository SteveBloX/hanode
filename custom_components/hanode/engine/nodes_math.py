"""Opérations mathématiques et agrégations."""

from __future__ import annotations

import math
import statistics

from .base import NodeError, node, param, port
from .values import flatten, tidy, to_bool, to_number

NUM = "number"


def _numbers(run, ignore_missing: bool) -> list[float] | None:
    numbers = [to_number(value) for value in flatten(run.variadic)]
    if ignore_missing:
        numbers = [n for n in numbers if n is not None]
    if not numbers or any(n is None for n in numbers):
        return None
    return numbers


def _ignore(default: bool):
    return param("ignore_missing", "Ignorer les indisponibles", "boolean", default)


def _result(value):
    return {"result": tidy(value)}


@node("add", "math", "Addition", "Additionne toutes les entrées.",
      variadic=NUM, outputs=[port("result", "Somme", NUM)], params=[_ignore(False)])
def _add(ctx, run):
    numbers = _numbers(run, run.config["ignore_missing"])
    return _result(None if numbers is None else math.fsum(numbers))


@node("multiply", "math", "Multiplication", "Multiplie toutes les entrées.",
      variadic=NUM, outputs=[port("result", "Produit", NUM)], params=[_ignore(False)])
def _multiply(ctx, run):
    numbers = _numbers(run, run.config["ignore_missing"])
    return _result(None if numbers is None else math.prod(numbers))


def _binary(type_, label, description, func, b_default=0, category="math"):
    def evaluate(ctx, run):
        a, b = to_number(run.inputs.get("a")), to_number(run.inputs.get("b"))
        if a is None or b is None:
            return _result(None)
        try:
            value = func(a, b)
        except ZeroDivisionError:
            raise NodeError("Division par zéro") from None
        except (OverflowError, ValueError):
            raise NodeError("Résultat non défini") from None
        if isinstance(value, complex):
            raise NodeError("Résultat non réel")
        return _result(value)

    node(type_, category, label, description,
         inputs=[port("a", "A", NUM, default=0), port("b", "B", NUM, default=b_default)],
         outputs=[port("result", "Résultat", NUM)])(evaluate)


_binary("subtract", "Soustraction", "A − B", lambda a, b: a - b)
_binary("divide", "Division", "A ÷ B", lambda a, b: a / b, 1)
_binary("modulo", "Modulo", "Reste de A ÷ B", lambda a, b: a % b, 1)
_binary("power", "Puissance", "A élevé à la puissance B", lambda a, b: a**b, 2)
_binary("percentage", "Pourcentage", "A en pourcentage de B", lambda a, b: a / b * 100, 100)


UNARY = {
    "abs": ("Valeur absolue", abs),
    "negate": ("Opposé", lambda x: -x),
    "invert": ("Inverse (1/x)", lambda x: 1 / x),
    "sqrt": ("Racine carrée", math.sqrt),
    "exp": ("Exponentielle", math.exp),
    "ln": ("Logarithme népérien", math.log),
    "log10": ("Logarithme base 10", math.log10),
    "log2": ("Logarithme base 2", math.log2),
    "sin": ("Sinus (degrés)", lambda x: math.sin(math.radians(x))),
    "cos": ("Cosinus (degrés)", lambda x: math.cos(math.radians(x))),
    "tan": ("Tangente (degrés)", lambda x: math.tan(math.radians(x))),
    "asin": ("Arc sinus (degrés)", lambda x: math.degrees(math.asin(x))),
    "acos": ("Arc cosinus (degrés)", lambda x: math.degrees(math.acos(x))),
    "atan": ("Arc tangente (degrés)", lambda x: math.degrees(math.atan(x))),
}


@node("function", "math", "Fonction", "Valeur absolue, racine, logarithme, trigonométrie…",
      inputs=[port("x", "X", NUM, default=0)], outputs=[port("result", "Résultat", NUM)],
      params=[param("function", "Fonction", "select", "abs",
                    options=[(key, value[0]) for key, value in UNARY.items()])])
def _function(ctx, run):
    x = to_number(run.inputs.get("x"))
    if x is None:
        return _result(None)
    try:
        return _result(UNARY[run.config["function"]][1](x))
    except (ValueError, ZeroDivisionError, OverflowError, KeyError):
        raise NodeError("Résultat non défini") from None


@node("round", "math", "Arrondi", "Arrondit à un nombre de décimales.",
      inputs=[port("x", "X", NUM, default=0), port("digits", "Décimales", NUM, default=1)],
      outputs=[port("result", "Résultat", NUM)],
      params=[param("mode", "Méthode", "select", "nearest",
                    options=[("nearest", "Au plus proche"), ("floor", "Inférieur"), ("ceil", "Supérieur")])])
def _round(ctx, run):
    x, digits = to_number(run.inputs.get("x")), to_number(run.inputs.get("digits"))
    if x is None or digits is None:
        return _result(None)
    digits = max(-12, min(12, int(digits)))
    mode = run.config["mode"]
    if mode == "nearest":
        return _result(round(x, digits))
    factor = 10**digits
    func = math.floor if mode == "floor" else math.ceil
    return _result(func(round(x * factor, 8)) / factor)


@node("clamp", "math", "Borner", "Limite la valeur entre un minimum et un maximum.",
      inputs=[port("x", "X", NUM, default=0), port("min", "Min", NUM, default=0),
              port("max", "Max", NUM, default=100)],
      outputs=[port("result", "Résultat", NUM)])
def _clamp(ctx, run):
    x, low, high = (to_number(run.inputs.get(k)) for k in ("x", "min", "max"))
    if None in (x, low, high):
        return _result(None)
    return _result(min(max(x, low), high))


@node("noise_gate", "math", "Seuil de bruit", "Remplace les petites valeurs par une valeur fixe (ex. 0,3 W → 0).",
      inputs=[port("x", "X", NUM, default=0), port("threshold", "Seuil", NUM, default=5)],
      outputs=[port("result", "Résultat", NUM)],
      params=[
          param("below", "Valeur en dessous du seuil", "number", 0),
          param("absolute", "Comparer la valeur absolue", "boolean", True,
                help="Coché : −3 et 3 sont traités pareil. Décoché : seules les petites valeurs positives sont écartées"),
      ])
def _noise_gate(ctx, run):
    x, threshold = (to_number(run.inputs.get(k)) for k in ("x", "threshold"))
    if x is None or threshold is None:
        return _result(None)
    kept = (abs(x) if run.config["absolute"] else x) > threshold
    return _result(x if kept else to_number(run.config["below"]) or 0)


@node("map_range", "math", "Changer d'échelle", "Convertit un intervalle vers un autre (règle de trois).",
      inputs=[port("x", "X", NUM, default=0),
              port("in_min", "Entrée min", NUM, default=0), port("in_max", "Entrée max", NUM, default=100),
              port("out_min", "Sortie min", NUM, default=0), port("out_max", "Sortie max", NUM, default=1)],
      outputs=[port("result", "Résultat", NUM)],
      params=[param("clamp", "Borner à la sortie", "boolean", False)])
def _map_range(ctx, run):
    values = [to_number(run.inputs.get(k)) for k in ("x", "in_min", "in_max", "out_min", "out_max")]
    if None in values:
        return _result(None)
    x, in_min, in_max, out_min, out_max = values
    if in_max == in_min:
        raise NodeError("Intervalle d'entrée vide")
    result = out_min + (x - in_min) * (out_max - out_min) / (in_max - in_min)
    if run.config["clamp"]:
        low, high = sorted((out_min, out_max))
        result = min(max(result, low), high)
    return _result(result)


AGGREGATIONS = {
    "sum": ("Somme", "Total des valeurs.", math.fsum),
    "mean": ("Moyenne", "Moyenne arithmétique.", statistics.fmean),
    "median": ("Médiane", "Valeur centrale.", statistics.median),
    "min": ("Minimum", "La plus petite valeur.", min),
    "max": ("Maximum", "La plus grande valeur.", max),
    "spread": ("Étendue", "Maximum − minimum.", lambda v: max(v) - min(v)),
    "stdev": ("Écart type", "Dispersion des valeurs.", statistics.pstdev),
}


def _aggregation(key, label, description, func):
    def evaluate(ctx, run):
        numbers = _numbers(run, run.config["ignore_missing"])
        return _result(None if numbers is None else func(numbers))

    node(f"agg_{key}", "stats", label, description,
         variadic=NUM, outputs=[port("result", label, NUM)], params=[_ignore(True)])(evaluate)


for _key, (_label, _description, _func) in AGGREGATIONS.items():
    _aggregation(_key, _label, _description, _func)


@node("count_true", "stats", "Compter les actifs", "Combien d'entrées sont vraies (on, ouvert…).",
      variadic="bool", outputs=[port("count", "Actifs", NUM), port("total", "Total", NUM)])
def _count_true(ctx, run):
    values = [to_bool(v) for v in flatten(run.variadic)]
    return {"count": sum(1 for v in values if v), "total": len(values)}


@node("count_available", "stats", "Compter les disponibles", "Combien d'entrées ont une valeur.",
      variadic="any", outputs=[port("count", "Disponibles", NUM), port("missing", "Manquantes", NUM)])
def _count_available(ctx, run):
    values = flatten(run.variadic)
    available = sum(1 for v in values if v is not None)
    return {"count": available, "missing": len(values) - available}
