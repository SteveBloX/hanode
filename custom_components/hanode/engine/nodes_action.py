"""Actions des entités commandables et des automatisations (exécutées par `graph.run_from`)."""

from __future__ import annotations

from .base import ACTIONABLE, NODES, NodeDef, exec_port, param, port

THEN = port("then", "Ensuite", "exec", kind="exec")


def _action(type_, category, label, description, inputs, outputs, params=(), variadic=None):
    NODES[type_] = NodeDef(
        type_, category, label, description,
        inputs=list(inputs), outputs=list(outputs), params=list(params),
        variadic=variadic, platforms=ACTIONABLE,
    )


_action(
    "call_service", "action", "Appeler une action", "Appelle une action (service) Home Assistant.",
    [exec_port()], [THEN],
    [
        param("service", "Action", "service", ""),
        param("target", "Cibles", "entities", []),
        param("data", "Données", "service_data", [],
              help="Valeur fixe, ou une entrée à brancher"),
    ],
)
_action(
    "branch", "action", "Condition", "Poursuit selon une condition.",
    [exec_port(), port("condition", "Condition", "bool")],
    [port("true", "Si vrai", "exec", kind="exec"), port("false", "Si faux", "exec", kind="exec")],
)
_action(
    "wait", "action", "Attendre", "Marque une pause avant de poursuivre.",
    [exec_port(), port("seconds", "Secondes", "number", default=1)], [THEN],
)
