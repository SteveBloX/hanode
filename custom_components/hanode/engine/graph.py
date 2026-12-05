"""Validation et exécution d'un graphe."""

from __future__ import annotations

import copy
from datetime import timedelta
import re
from typing import Any, Awaitable, Callable

from .base import AUTOMATION, COMMANDABLE, NODES, PLATFORMS, EvalContext, NodeError, NodeRun
from .nodes_time import HISTORY_DAYS, period_start
from .values import parse_literal, to_number

MAX_NODES = 300
MAX_FLAT = 600
MAX_DEPTH = 6
SUBFLOW = "subflow"
MAX_ACTION_STEPS = 200
MAX_WAIT = 3600.0

VARIADIC_HANDLE = re.compile(r"^in(\d+)$")


class GraphError(ValueError):
    """Graphe refusé à l'enregistrement."""


def _defaults(definition) -> dict[str, Any]:
    config = {p["id"]: copy.deepcopy(p["default"]) for p in definition.params}
    for item in definition.inputs:
        if item["default"] is not None:
            config[item["id"]] = item["default"]
    return config


def _config(node: dict) -> dict[str, Any]:
    definition = NODES[node["type"]]
    config = _defaults(definition)
    config.update({k: v for k, v in (node.get("config") or {}).items() if v is not None})
    return config


def _output_ids(node: dict) -> set[str]:
    if node["type"] == SUBFLOW:
        return set(_boundary(node, "sub_output"))
    return {o["id"] for o in NODES[node["type"]].outputs}


def _input_ids(node: dict) -> set[str]:
    if node["type"] == SUBFLOW:
        return set(_boundary(node, "sub_input"))
    definition = NODES[node["type"]]
    ids = {item["id"] for item in definition.inputs}
    config = _config(node)
    if node["type"] == "output":
        ids |= {f"attr:{name}" for name in config["attributes"]}
    if node["type"] == "call_service":
        ids |= {f"data:{row.get('key')}" for row in config["data"] if row.get("key")}
    return ids


def _is_exec_input(node: dict, handle: str) -> bool:
    return any(i["id"] == handle and i["kind"] == "exec" for i in NODES[node["type"]].inputs)


def _is_exec_output(node: dict, handle: str) -> bool:
    return any(o["id"] == handle and o["kind"] == "exec" for o in NODES[node["type"]].outputs)


def topological_order(nodes: dict[str, dict], edges: list[dict]) -> list[str]:
    pending = {node_id: 0 for node_id in nodes}
    following: dict[str, list[str]] = {node_id: [] for node_id in nodes}
    for edge in edges:
        pending[edge["target"]] += 1
        following[edge["source"]].append(edge["target"])
    ready = [node_id for node_id, count in pending.items() if count == 0]
    order: list[str] = []
    while ready:
        node_id = ready.pop(0)
        order.append(node_id)
        for target in following[node_id]:
            pending[target] -= 1
            if pending[target] == 0:
                ready.append(target)
    if len(order) != len(nodes):
        raise GraphError("Le graphe contient une boucle (utilisez « Valeur actuelle » pour boucler)")
    return order


def _inner(node: dict) -> dict:
    graph = (node.get("config") or {}).get("graph")
    return graph if isinstance(graph, dict) else {"nodes": [], "edges": []}


def _boundary(node: dict, kind: str) -> list[str]:
    """Identifiants des prises d'un sous-bloc : ses nœuds « entrée » ou « sortie »."""
    return [n["id"] for n in _inner(node).get("nodes") or [] if n["type"] == kind]


def _expand(graph: dict, depth: int = 0) -> tuple[dict, list[tuple[str, str, str]]]:
    """Graphe sans sous-blocs, et alias (sous-bloc, sortie, nœud interne qui la porte).

    Les nœuds d'un sous-bloc `s` deviennent `s/<id>` ; les liens qui entrent ou
    sortent du sous-bloc se branchent sur ses prises d'entrée et de sortie.
    """
    nodes = graph.get("nodes") or []
    if not any(n["type"] == SUBFLOW for n in nodes):
        return graph, []
    if depth >= MAX_DEPTH:
        raise GraphError("Sous-blocs imbriqués trop profondément")
    flat_nodes: list[dict] = []
    flat_edges: list[dict] = []
    aliases: list[tuple[str, str, str]] = []
    ports: dict[str, tuple[set[str], set[str]]] = {}
    for node in nodes:
        if node["type"] != SUBFLOW:
            flat_nodes.append(node)
            continue
        prefix = f"{node['id']}/"
        outputs = _boundary(node, "sub_output")
        ports[node["id"]] = (set(_boundary(node, "sub_input")), set(outputs))
        inner, inner_aliases = _expand(_inner(node), depth + 1)
        flat_nodes += [{**n, "id": prefix + n["id"]} for n in inner.get("nodes") or []]
        flat_edges += [
            {**e, "id": prefix + e["id"], "source": prefix + e["source"], "target": prefix + e["target"]}
            for e in inner.get("edges") or []
        ]
        aliases += [(prefix + s, h, prefix + src) for s, h, src in inner_aliases]
        aliases += [(node["id"], h, prefix + h) for h in outputs]
    for edge in graph.get("edges") or []:
        edge = dict(edge)
        if edge["target"] in ports:
            if edge["targetHandle"] not in ports[edge["target"]][0]:
                continue
            edge["target"], edge["targetHandle"] = f"{edge['target']}/{edge['targetHandle']}", "value"
        if edge["source"] in ports:
            if edge["sourceHandle"] not in ports[edge["source"]][1]:
                continue
            edge["source"], edge["sourceHandle"] = f"{edge['source']}/{edge['sourceHandle']}", "value"
        flat_edges.append(edge)
    return {"nodes": flat_nodes, "edges": flat_edges}, aliases


def flatten(graph: dict) -> dict:
    """Le graphe tel que le calcule le moteur : sans sous-blocs."""
    return _expand(graph)[0]


def _check_graph(graph: dict, platform: str, depth: int) -> dict[tuple[str, str], bool]:
    """Vérifie un graphe (et ses sous-blocs) ; retourne les entrées déjà reliées."""
    node_list = graph.get("nodes") or []
    edges = graph.get("edges") or []
    if len(node_list) > MAX_NODES:
        raise GraphError(f"Trop de nœuds (maximum {MAX_NODES})")
    if depth > MAX_DEPTH:
        raise GraphError("Sous-blocs imbriqués trop profondément")
    nodes: dict[str, dict] = {}
    for node in node_list:
        definition = NODES.get(node.get("type"))
        if definition is None:
            raise GraphError(f"Type de nœud inconnu : {node.get('type')}")
        if definition.platforms and platform not in definition.platforms:
            raise GraphError(f"« {definition.label} » n'est pas disponible pour ce type d'entité")
        if node["id"] in nodes or "/" in node["id"]:
            raise GraphError("Identifiants de nœuds en double")
        if depth == 0 and node["type"] in ("sub_input", "sub_output"):
            raise GraphError("Les entrées et sorties de sous-bloc se posent dans un sous-bloc")
        if depth > 0 and (
            node["type"] == "output"
            or any(item["kind"] == "exec" for item in definition.inputs + definition.outputs)
        ):
            raise GraphError(f"« {definition.label} » ne peut pas se placer dans un sous-bloc")
        nodes[node["id"]] = node

    taken: dict[tuple[str, str], bool] = {}
    for edge in edges:
        source, target = nodes.get(edge.get("source")), nodes.get(edge.get("target"))
        if source is None or target is None:
            raise GraphError("Lien vers un nœud inexistant")
        handle, source_handle = edge.get("targetHandle"), edge.get("sourceHandle")
        target_def, source_def = NODES[target["type"]], NODES[source["type"]]
        variadic = bool(target_def.variadic and VARIADIC_HANDLE.match(handle or ""))
        if not variadic and handle not in _input_ids(target):
            raise GraphError(f"Entrée inconnue sur « {target_def.label} »")
        if source_handle not in _output_ids(source):
            raise GraphError(f"Sortie inconnue sur « {source_def.label} »")
        if _is_exec_output(source, source_handle) != _is_exec_input(target, handle):
            raise GraphError("Un lien d'action ne peut pas transporter une valeur")
        if not _is_exec_input(target, handle):
            if (target["id"], handle) in taken:
                raise GraphError("Une entrée ne peut recevoir qu'un seul lien")
            taken[(target["id"], handle)] = True

    topological_order(nodes, edges)
    for node in node_list:
        if node["type"] == SUBFLOW:
            _check_graph(_inner(node), platform, depth + 1)
    return taken


def validate(graph: dict, platform: str, *, strict: bool = True) -> None:
    """`strict` exige un graphe publiable ; l'aperçu accepte un graphe incomplet."""
    if platform not in PLATFORMS and platform != AUTOMATION:
        raise GraphError(f"Type d'entité inconnu : {platform}")
    node_list = graph.get("nodes") or []
    taken = _check_graph(graph, platform, 0)
    flat = flatten(graph)
    if len(flat["nodes"]) > MAX_FLAT:
        raise GraphError(f"Trop de nœuds au total (maximum {MAX_FLAT})")
    # Une boucle peut passer par plusieurs sous-blocs.
    topological_order({n["id"]: n for n in flat["nodes"]}, flat["edges"])

    outputs = [n for n in node_list if n["type"] == "output"]
    if len(outputs) > 1:
        raise GraphError("Une entité n'a qu'un seul nœud « Sortie »")
    if strict and platform == AUTOMATION and not any(n["type"].startswith("when_") for n in node_list):
        raise GraphError("Ajoutez au moins un déclencheur")
    if strict and platform in ("sensor", "binary_sensor"):
        if not outputs or (outputs[0]["id"], "value") not in taken:
            raise GraphError("Reliez une valeur à l'entrée « État » du nœud « Sortie »")


def referenced_entities(graph: dict) -> set[str]:
    found: set[str] = set()
    for node in flatten(graph).get("nodes") or []:
        config = node.get("config") or {}
        if node["type"] in ("entity", "entity_info") and config.get("entity_id"):
            found.add(config["entity_id"])
        elif node["type"] == "entities":
            found.update(config.get("entity_ids") or [])
    return found

class Plan:
    """Graphe préparé une fois : évite de refaire l'analyse à chaque évaluation."""

    def __init__(self, graph: dict) -> None:
        graph, self.aliases = _expand(graph)
        nodes = {node["id"]: node for node in graph.get("nodes") or []}
        edges = graph.get("edges") or []
        incoming: dict[str, list[dict]] = {node_id: [] for node_id in nodes}
        for edge in edges:
            incoming[edge["target"]].append(edge)

        self.node_ids = set(nodes)
        self.steps: list[tuple] = []
        for node_id in topological_order(nodes, edges):
            node = nodes[node_id]
            definition = NODES[node["type"]]
            if definition.evaluate is None:
                continue
            config = _config(node)
            base = {
                item["id"]: config.get(item["id"])
                for item in definition.inputs
                if item["kind"] == "value"
            }
            wires: list[tuple[str, str, str]] = []
            many: list[tuple[int, str | None, Any]] = []
            for edge in incoming[node_id]:
                if _is_exec_input(node, edge["targetHandle"]):
                    continue
                match = VARIADIC_HANDLE.match(edge["targetHandle"])
                if definition.variadic and match:
                    many.append((int(match.group(1)), edge["source"], edge["sourceHandle"]))
                else:
                    wires.append((edge["targetHandle"], edge["source"], edge["sourceHandle"]))
            if definition.variadic:
                # Une entrée libre peut porter une valeur saisie directement.
                wired = {index for index, _, _ in many}
                for key, raw in (node.get("config") or {}).items():
                    match = VARIADIC_HANDLE.match(key)
                    if match and int(match.group(1)) not in wired and raw not in (None, ""):
                        many.append((int(match.group(1)), None, parse_literal(raw)))
            many.sort(key=lambda item: item[0])
            connected = frozenset(handle for handle, _, _ in wires)
            self.steps.append((node_id, definition, config, base, wires, connected, many))

    def evaluate(self, ctx: EvalContext) -> tuple[dict[str, dict], dict[str, str]]:
        """Évalue tous les nœuds de valeur. Retourne (sorties, erreurs) par nœud."""
        outputs: dict[str, dict] = {}
        errors: dict[str, str] = {}
        for node_id, definition, config, base, wires, connected, many in self.steps:
            inputs = dict(base)
            for handle, source, source_handle in wires:
                inputs[handle] = outputs.get(source, {}).get(source_handle)
            if ctx.shared:
                config = with_shared(definition, config, ctx.shared)
            run = NodeRun(
                config=config,
                inputs=inputs,
                connected=connected,
                variadic=[
                    value if source is None else outputs.get(source, {}).get(value)
                    for _, source, value in many
                ],
                state=ctx.state.setdefault(node_id, {}),
                indexes=[index for index, _, _ in many],
            )
            try:
                outputs[node_id] = definition.evaluate(ctx, run)
            except NodeError as err:
                errors[node_id] = str(err)
                outputs[node_id] = {}
            except Exception as err:  # noqa: BLE001 - un nœud ne doit pas casser le flux
                errors[node_id] = f"{type(err).__name__} : {err}"
                outputs[node_id] = {}
        for node_id in list(ctx.state):
            if node_id not in self.node_ids or not ctx.state[node_id]:
                del ctx.state[node_id]
        # Un sous-bloc rend ses sorties et signale l'erreur d'un de ses nœuds.
        for block, handle, source in self.aliases:
            outputs.setdefault(block, {})[handle] = outputs.get(source, {}).get("value")
        for block in {block for block, _, _ in self.aliases}:
            inside = next((msg for key, msg in errors.items() if key.startswith(f"{block}/")), None)
            if inside:
                errors[block] = f"Dans le sous-bloc : {inside}"
        return outputs, errors


def with_shared(definition, config: dict, shared: dict) -> dict:
    """Les réglages communs remplacent ceux de la carte quand ils sont renseignés."""
    common = {
        item["id"]: shared[item["shared"]][item["id"]]
        for item in definition.params
        if item["shared"] and item["id"] in shared.get(item["shared"], {})
    }
    return {**config, **common} if common else config


def check_shared(group: str, values: dict) -> dict:
    """Valide des réglages communs reçus de l'éditeur."""
    kinds = {
        item["id"]: item["kind"]
        for definition in NODES.values()
        for item in definition.params
        if item["shared"] == group
    }
    for key, value in values.items():
        if key not in kinds:
            raise GraphError(f"Réglage inconnu : {group}.{key}")
        wanted = (int, float) if kinds[key] == "number" else str
        if value is not None and not isinstance(value, wanted):
            raise GraphError(f"Valeur invalide pour {key}")
    return values


def shared_from_flows(flows: list[dict]) -> dict:
    """Reprend les réglages saisis dans les cartes avant qu'ils deviennent communs."""
    shared: dict[str, dict] = {}
    for flow in flows:
        for item in flow["graph"]["nodes"]:
            definition = NODES.get(item["type"])
            for spec in definition.params if definition else []:
                value = (item.get("config") or {}).get(spec["id"])
                if spec["shared"] and value not in (None, ""):
                    shared.setdefault(spec["shared"], {}).setdefault(spec["id"], value)
    return shared


def evaluate(graph: dict, ctx: EvalContext) -> tuple[dict[str, dict], dict[str, str]]:
    return Plan(graph).evaluate(ctx)


def subgraph(graph: dict, wanted: set[str]) -> dict:
    """Les nœuds demandés et tout ce dont leur calcul dépend."""
    nodes = {node["id"]: node for node in graph.get("nodes") or []}
    edges = graph.get("edges") or []
    sources: dict[str, list[str]] = {node_id: [] for node_id in nodes}
    for edge in edges:
        sources[edge["target"]].append(edge["source"])
    output = next((i for i, node in nodes.items() if node["type"] == "output"), None)

    def loops_back(node: dict) -> bool:
        if node["type"] == "current_value":
            return True
        return node["type"] == SUBFLOW and any(loops_back(n) for n in _inner(node).get("nodes") or [])

    needed: set[str] = set()
    stack = [node_id for node_id in wanted if node_id in nodes]
    while stack:
        node_id = stack.pop()
        if node_id in needed:
            continue
        needed.add(node_id)
        stack.extend(sources[node_id])
        # « Valeur actuelle » reboucle sur la sortie de l'entité.
        if loops_back(nodes[node_id]) and output is not None:
            stack.append(output)
    return {
        "nodes": [node for node_id, node in nodes.items() if node_id in needed],
        "edges": [e for e in edges if e["source"] in needed and e["target"] in needed],
    }

def unseeded(graph: dict, state: dict, now) -> dict[str, Any]:
    """Nœuds à cumul encore sans mémoire à reprendre de l'historique : {nœud: début}."""
    found = {}
    for node in flatten(graph).get("nodes") or []:
        if node["type"] not in ("integral", "running_total", "value_at") or node["id"] in state:
            continue
        config = _config(node)
        if not config["history"]:
            continue
        if node["type"] == "integral":
            found[node["id"]] = period_start(config["reset"], now)
        elif node["type"] == "value_at":
            # Deux jours suffisent pour franchir l'heure choisie au moins une fois.
            found[node["id"]] = now - timedelta(days=2)
        else:
            found[node["id"]] = now - timedelta(days=HISTORY_DAYS)
    return found


def _precision(value: Any) -> int | None:
    number = to_number(value)
    return None if number is None else int(min(max(round(number), 0), 10))


def sub_entities(graph: dict) -> list[dict]:
    """Sous-entités déclarées par les nœuds « Sortie d'entité secondaire » (sous-blocs compris)."""
    found = []
    seen: set[str] = set()
    for node in flatten(graph).get("nodes") or []:
        if node["type"] == "sub_entity":
            config = _config(node)
            # L'identité suit le nœud, pas son emplacement : le déplacer dans un
            # sous-bloc ne doit pas casser les graphes qui utilisent l'entité.
            key = str(config.get("uid") or "").strip() or node["id"]
            if key in seen:
                key = f"{key}~{node['id']}"
            seen.add(key)
            found.append(
                {
                    "key": key,
                    "node": node["id"],
                    "name": str(config["name"] or "").strip() or "Sous-entité",
                    "kind": config["kind"] if config["kind"] in ("sensor", "binary_sensor") else "sensor",
                    "unit": str(config["unit"] or "").strip() or None,
                    "precision": _precision(config.get("precision")),
                    "expose": bool(config["expose"]),
                }
            )
    return found


def result_of(graph: dict, outputs: dict[str, dict]) -> dict | None:
    """Valeur du nœud « Sortie », ou None si l'état n'est pas relié."""
    node = next((n for n in graph.get("nodes") or [] if n["type"] == "output"), None)
    if node is None:
        return None
    linked = {
        e["targetHandle"] for e in graph.get("edges") or [] if e["target"] == node["id"]
    }
    result = dict(outputs.get(node["id"], {}))
    result["has_value"] = "value" in linked
    return result


Evaluator = Callable[[], dict[str, dict]]


async def run_from(
    graph: dict,
    starts: list[str],
    snapshot: Evaluator,
    call_service: Callable[[str, str, dict, list[str]], Awaitable[None]],
    sleep: Callable[[float], Awaitable[None]],
    trace: Callable[[str], None] | None = None,
) -> None:
    """Suit les liens d'action qui partent des déclencheurs `starts`.

    `snapshot` réévalue les valeurs juste avant chaque action ; `trace` reçoit
    une phrase par étape franchie (journal d'une automatisation).
    """
    nodes = {node["id"]: node for node in graph.get("nodes") or []}
    edges = graph.get("edges") or []
    steps = 0

    def say(text: str) -> None:
        if trace is not None:
            trace(text)

    def following(node_id: str, handle: str) -> list[str]:
        return [e["target"] for e in edges if e["source"] == node_id and e["sourceHandle"] == handle]

    def value_of(node: dict, handle: str, outputs: dict) -> tuple[bool, Any]:
        for edge in edges:
            if edge["target"] == node["id"] and edge["targetHandle"] == handle:
                return True, outputs.get(edge["source"], {}).get(edge["sourceHandle"])
        return False, None

    async def run(node_id: str) -> None:
        nonlocal steps
        steps += 1
        if steps > MAX_ACTION_STEPS:
            raise GraphError("Trop d'actions enchaînées")
        node = nodes[node_id]
        config = _config(node)
        outputs = snapshot()
        handle = "then"
        if node["type"] == "call_service":
            domain, _, service = str(config["service"]).partition(".")
            if not service:
                raise GraphError("Aucune action choisie dans « Appeler une action »")
            data: dict[str, Any] = {}
            for row in config["data"]:
                key = row.get("key")
                if not key:
                    continue
                connected, value = value_of(node, f"data:{key}", outputs)
                if not connected:
                    value = parse_literal(row.get("value", ""))
                if value is None:
                    raise GraphError(f"Donnée « {key} » indisponible : action annulée")
                data[key] = value
            targets = list(config["target"])
            say(f"Appel de {domain}.{service}" + (f" sur {', '.join(targets)}" if targets else ""))
            await call_service(domain, service, data, targets)
        elif node["type"] == "branch":
            _, condition = value_of(node, "condition", outputs)
            if condition is None:
                say("Condition indisponible : arrêt")
                return
            from .values import to_bool

            handle = "true" if to_bool(condition) else "false"
            say(f"Condition : {'vrai' if handle == 'true' else 'faux'}")
        elif node["type"] == "wait":
            connected, seconds = value_of(node, "seconds", outputs)
            if not connected:
                seconds = config["seconds"]
            try:
                seconds = float(seconds)
            except (TypeError, ValueError):
                seconds = 0.0
            seconds = min(max(seconds, 0.0), MAX_WAIT)
            say(f"Attente de {seconds:g} s")
            await sleep(seconds)
        for target in following(node_id, handle):
            await run(target)

    for start in starts:
        for target in following(start, "exec"):
            await run(target)


async def run_event(
    graph: dict,
    trigger_type: str,
    snapshot: Evaluator,
    call_service: Callable[[str, str, dict, list[str]], Awaitable[None]],
    sleep: Callable[[float], Awaitable[None]],
) -> None:
    """Lance les actions de tous les déclencheurs d'un type (entités commandables)."""
    starts = [n["id"] for n in graph.get("nodes") or [] if n["type"] == trigger_type]
    await run_from(graph, starts, snapshot, call_service, sleep)


def persistent_state(state: dict[str, dict]) -> dict[str, dict]:
    """Retire les clés volatiles avant l'enregistrement sur disque."""
    result = {}
    for node_id, values in state.items():
        kept = {k: v for k, v in values.items() if not k.startswith("_")}
        if kept:
            result[node_id] = kept
    return result


__all__ = [
    "COMMANDABLE",
    "GraphError",
    "evaluate",
    "flatten",
    "persistent_state",
    "referenced_entities",
    "result_of",
    "run_event",
    "run_from",
    "sub_entities",
    "validate",
]
