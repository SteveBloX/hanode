"""Moteur de graphes HANode, indépendant de Home Assistant."""

from . import (  # noqa: F401 - enregistrement
    nodes_action,
    nodes_io,
    nodes_logic,
    nodes_math,
    nodes_note,
    nodes_schedule,
    nodes_time,
)
from .base import CATEGORIES, COMMANDABLE, NODES, PLATFORMS, EvalContext, StateInfo
from .graph import (
    GraphError,
    check_shared,
    evaluate,
    persistent_state,
    referenced_entities,
    result_of,
    run_event,
    shared_from_flows,
    subgraph,
    unseeded,
    validate,
)
from .simulate import simulate


def catalog() -> dict:
    return {
        "categories": CATEGORIES,
        "nodes": [definition.as_dict() for definition in NODES.values()],
    }


__all__ = [
    "CATEGORIES",
    "COMMANDABLE",
    "NODES",
    "PLATFORMS",
    "EvalContext",
    "GraphError",
    "StateInfo",
    "catalog",
    "check_shared",
    "evaluate",
    "persistent_state",
    "referenced_entities",
    "result_of",
    "run_event",
    "shared_from_flows",
    "simulate",
    "subgraph",
    "unseeded",
    "validate",
]
