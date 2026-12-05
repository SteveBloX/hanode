"""Moteur de graphes HANode, indépendant de Home Assistant."""

from . import (  # noqa: F401 - enregistrement
    nodes_action,
    nodes_io,
    nodes_logic,
    nodes_math,
    nodes_memory,
    nodes_note,
    nodes_sub,
    nodes_schedule,
    nodes_time,
    nodes_trigger,
)
from .automation import TriggerTracker, trigger_nodes, watched_entities
from .base import (
    AUTOMATION,
    CATEGORIES,
    COMMANDABLE,
    NODES,
    PLATFORMS,
    EvalContext,
    StateInfo,
)
from .graph import (
    GraphError,
    check_shared,
    evaluate,
    flatten,
    persistent_state,
    referenced_entities,
    result_of,
    run_event,
    run_from,
    shared_from_flows,
    sub_entities,
    subgraph,
    unseeded,
    validate,
)
from .nodes_trigger import TRIGGER_TYPES
from .graph import Plan
from .simulate import simulate


def catalog() -> dict:
    return {
        "categories": CATEGORIES,
        "nodes": [definition.as_dict() for definition in NODES.values()],
    }


__all__ = [
    "AUTOMATION",
    "CATEGORIES",
    "COMMANDABLE",
    "NODES",
    "PLATFORMS",
    "Plan",
    "EvalContext",
    "GraphError",
    "StateInfo",
    "TRIGGER_TYPES",
    "TriggerTracker",
    "catalog",
    "check_shared",
    "evaluate",
    "flatten",
    "persistent_state",
    "referenced_entities",
    "result_of",
    "run_event",
    "run_from",
    "shared_from_flows",
    "simulate",
    "sub_entities",
    "subgraph",
    "trigger_nodes",
    "unseeded",
    "validate",
    "watched_entities",
]
