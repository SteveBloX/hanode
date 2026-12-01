"""Sous-blocs : un graphe rangé sous un nom, avec ses propres entrées et sorties.

Le moteur les aplatit avant tout calcul (voir `graph.flatten`) : un sous-bloc n'a
donc pas de fonction d'évaluation, seules ses prises d'entrée et de sortie
en ont (elles recopient leur valeur).
"""

from __future__ import annotations

from .base import NODES, NodeDef, node, param, port

SUBFLOW = "subflow"

NODES[SUBFLOW] = NodeDef(
    SUBFLOW,
    "sub",
    "Sous-bloc",
    "Regroupe des nœuds sous un nom. Double-clic pour l'ouvrir.",
    params=[param("name", "Nom", "text", "Sous-bloc")],
)


@node(
    "sub_input",
    "sub",
    "Entrée du sous-bloc",
    "Une valeur reçue de l'extérieur. Son nom devient celui d'une entrée du sous-bloc.",
    outputs=[port("value", "Valeur")],
    params=[param("name", "Nom", "text", "Entrée")],
)
def _sub_input(ctx, run):
    return {"value": run.inputs.get("value")}


@node(
    "sub_output",
    "sub",
    "Sortie du sous-bloc",
    "Une valeur rendue à l'extérieur. Son nom devient celui d'une sortie du sous-bloc.",
    inputs=[port("value", "Valeur")],
    params=[param("name", "Nom", "text", "Sortie")],
)
def _sub_output(ctx, run):
    return {"value": run.inputs.get("value")}
