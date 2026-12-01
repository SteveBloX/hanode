"""Définition des nœuds et contexte d'évaluation (aucune dépendance Home Assistant)."""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime
from typing import Any, Callable

COMMANDABLE = ["switch", "number", "button", "select", "text"]
# Une automatisation n'est pas une entité : elle a son propre « type » de graphe.
AUTOMATION = "automation"
# Plateformes où l'on peut enchaîner des actions.
ACTIONABLE = [*COMMANDABLE, AUTOMATION]
STATEFUL_PLATFORMS = ["sensor", "binary_sensor", "switch", "number", "select", "text"]
PLATFORMS = ["sensor", "binary_sensor", "number", "switch", "button", "select", "text"]

CATEGORIES: list[dict[str, str]] = [
    {"id": "input", "label": "Entrées"},
    {"id": "math", "label": "Maths"},
    {"id": "stats", "label": "Agrégation"},
    {"id": "time", "label": "Temps et signal"},
    {"id": "schedule", "label": "Horaires et tarifs"},
    {"id": "logic", "label": "Logique"},
    {"id": "text", "label": "Texte et conversion"},
    {"id": "event", "label": "Déclencheurs"},
    {"id": "action", "label": "Actions"},
    {"id": "output", "label": "Sortie"},
    {"id": "sub", "label": "Sous-blocs"},
    {"id": "note", "label": "Notes"},
]


def port(
    id: str,
    label: str,
    type: str = "any",
    *,
    kind: str = "value",
    default: Any = None,
    optional: bool = False,
) -> dict[str, Any]:
    """Port d'un nœud. Un `default` non nul est modifiable en ligne si le port est libre."""
    return {
        "id": id,
        "label": label,
        "type": type,
        "kind": kind,
        "default": default,
        "optional": optional,
    }


def exec_port(id: str = "exec", label: str = "") -> dict[str, Any]:
    return port(id, label, "exec", kind="exec")


def param(
    id: str,
    label: str,
    kind: str,
    default: Any = None,
    *,
    options: list[tuple[str, str]] | None = None,
    help: str | None = None,
    shared: str | None = None,
) -> dict[str, Any]:
    """`shared` : groupe de réglages communs à toutes les cartes, prioritaires sur la carte."""
    return {
        "id": id,
        "label": label,
        "kind": kind,
        "default": default,
        "options": [{"value": v, "label": l} for v, l in options] if options else None,
        "help": help,
        "shared": shared,
    }


@dataclass
class NodeDef:
    type: str
    category: str
    label: str
    description: str
    inputs: list[dict] = field(default_factory=list)
    outputs: list[dict] = field(default_factory=list)
    params: list[dict] = field(default_factory=list)
    # Entrées en nombre libre : in0, in1, ... Valeur = type attendu.
    variadic: str | None = None
    platforms: list[str] | None = None
    evaluate: Callable[["EvalContext", "NodeRun"], dict[str, Any]] | None = None

    def as_dict(self) -> dict[str, Any]:
        return {
            "type": self.type,
            "category": self.category,
            "label": self.label,
            "description": self.description,
            "inputs": self.inputs,
            "outputs": self.outputs,
            "params": self.params,
            "variadic": self.variadic,
            "platforms": self.platforms,
        }


NODES: dict[str, NodeDef] = {}


def node(type: str, category: str, label: str, description: str, **kwargs: Any):
    """Décorateur enregistrant la fonction d'évaluation d'un nœud."""

    def register(func):
        NODES[type] = NodeDef(type, category, label, description, evaluate=func, **kwargs)
        return func

    return register


@dataclass
class StateInfo:
    state: str
    attributes: dict[str, Any]
    last_changed: float


class NodeError(Exception):
    """Erreur affichée sur le nœud dans l'éditeur."""


@dataclass
class EvalContext:
    now: float
    local_now: datetime
    get_state: Callable[[str], StateInfo | None]
    render_template: Callable[[str, dict[str, Any]], Any] | None = None
    # Valeur actuelle de l'entité produite par ce flux.
    current_value: Any = None
    # Valeur reçue lors d'une commande (déclencheurs).
    command_value: Any = None
    state: dict[str, dict] = field(default_factory=dict)
    interval: float = 10.0
    # Réglages communs : {groupe: {paramètre: valeur}}.
    shared: dict[str, dict] = field(default_factory=dict)
    wake: float | None = None

    def wake_at(self, when: float) -> None:
        when = max(when, self.now + 0.2)
        if self.wake is None or when < self.wake:
            self.wake = when

    def tick(self) -> None:
        self.wake_at(self.now + self.interval)


@dataclass
class NodeRun:
    config: dict[str, Any]
    inputs: dict[str, Any]
    connected: set[str]
    variadic: list[Any]
    state: dict[str, Any]
    # Numéro d'entrée de chaque valeur de `variadic`.
    indexes: list[int] = field(default_factory=list)
