/* Sous-blocs : un graphe rangé dans le `config` d'un nœud « subflow ». */
import type { Graph, GraphNode } from "./types";

export interface SubPort {
  id: string;
  label: string;
}

const EMPTY: Graph = { nodes: [], edges: [] };

export const innerOf = (node: GraphNode): Graph => node.config.graph ?? EMPTY;

/** Prises d'un sous-bloc : ses nœuds « entrée » et « sortie », nommés. */
export function portsOf(graph: Graph | undefined) {
  const named = (type: string, fallback: string): SubPort[] =>
    (graph?.nodes ?? []).filter((n) => n.type === type).map((n) => ({ id: n.id, label: n.config.name || fallback }));
  return { inputs: named("sub_input", "Entrée"), outputs: named("sub_output", "Sortie") };
}

/** Le graphe affiché après avoir ouvert les sous-blocs de `path` ; null si le chemin n'existe plus. */
export function getAt(root: Graph, path: string[]): Graph | null {
  let graph = root;
  for (const id of path) {
    const node = graph.nodes.find((n) => n.id === id && n.type === "subflow");
    if (!node) return null;
    graph = innerOf(node);
  }
  return graph;
}

/** Remplace le graphe situé à `path` par `view`. */
export function setAt(root: Graph, path: string[], view: Graph): Graph {
  if (!path.length) return view;
  const [head, ...rest] = path;
  return {
    ...root,
    nodes: root.nodes.map((n) =>
      n.id === head && n.type === "subflow" ? { ...n, config: { ...n.config, graph: setAt(innerOf(n), rest, view) } } : n,
    ),
  };
}

/** Retire les liens vers des prises de sous-bloc qui n'existent plus. */
export function prune(graph: Graph): Graph {
  const nodes = graph.nodes.map((n) =>
    n.type === "subflow" ? { ...n, config: { ...n.config, graph: prune(innerOf(n)) } } : n,
  );
  const blocks = new Map(nodes.filter((n) => n.type === "subflow").map((n) => [n.id, portsOf(innerOf(n))]));
  const has = (list: SubPort[], id: string) => list.some((p) => p.id === id);
  const edges = graph.edges.filter((edge) => {
    const target = blocks.get(edge.target);
    const source = blocks.get(edge.source);
    return (!target || has(target.inputs, edge.targetHandle)) && (!source || has(source.outputs, edge.sourceHandle));
  });
  return { nodes, edges };
}

/** Tous les nœuds, ceux des sous-blocs compris. */
export const allNodes = (graph: Graph): GraphNode[] =>
  graph.nodes.flatMap((n) => (n.type === "subflow" ? [n, ...allNodes(innerOf(n))] : [n]));

/** Ce qui détermine le calcul d'un nœud : sans note ni taille. */
export function nodeLogic(node: GraphNode): unknown {
  const { note, width, height, collapsed, ...config } = node.config;
  return [node.type, node.type === "subflow" ? { ...config, graph: logicOf(innerOf(node)) } : config];
}

/** Ce qui détermine le calcul d'un graphe : sans position ni commentaire. */
export function logicOf(graph: Graph): unknown {
  return [graph.nodes.filter((n) => n.type !== "comment").map((n) => [n.id, nodeLogic(n)]), graph.edges];
}
