/* Ne rejouer que ce qui a changé, puis fusionner avec le rejeu précédent. */
import { allNodes, nodeLogic } from "./subflow";
import type { Graph, HistoryData, HistoryFrame } from "./types";

/** Empreinte de tout ce qui détermine le calcul d'un nœud (pas sa position). */
export function signatures(graph: Graph): Record<string, string> {
  return Object.fromEntries(
    graph.nodes.filter((node) => node.type !== "comment").map((node) => {
      const inputs = graph.edges
        .filter((edge) => edge.target === node.id)
        .map((edge) => `${edge.targetHandle}<${edge.source}.${edge.sourceHandle}`)
        .sort();
      return [node.id, JSON.stringify([nodeLogic(node), inputs])];
    }),
  );
}

/** Les nœuds modifiés et tous ceux qui en dépendent. */
export function affectedNodes(graph: Graph, previous: Record<string, string>, next: Record<string, string>) {
  const stack = Object.keys(next).filter((id) => next[id] !== previous[id]);
  const affected = new Set<string>();
  while (stack.length) {
    const id = stack.pop()!;
    if (affected.has(id)) continue;
    affected.add(id);
    graph.edges.filter((edge) => edge.source === id).forEach((edge) => stack.push(edge.target));
    // La sortie alimente en retour les nœuds « Valeur actuelle ».
    if (graph.nodes.find((n) => n.id === id)?.type === "output") {
      graph.nodes.filter((n) => allNodes({ nodes: [n], edges: [] }).some((x) => x.type === "current_value")).forEach((n) => stack.push(n.id));
    }
  }
  return [...affected];
}

const without = <T>(record: Record<string, T>, drop: (key: string) => boolean): Record<string, T> =>
  Object.fromEntries(Object.entries(record).filter(([key]) => !drop(key)));

/**
 * Reprend `old` en y remplaçant les nœuds de `patch` et en retirant ceux qui
 * n'existent plus. Retourne null si les instants ne correspondent pas.
 */
export function mergeHistory(old: HistoryData, patch: HistoryData | null, graph: Graph): HistoryData | null {
  if (patch && (patch.frames.length !== old.frames.length || patch.frames.some((f, i) => Math.abs(f.t - old.frames[i].t) > 0.01))) {
    return null;
  }
  const alive = new Set(graph.nodes.map((n) => n.id));
  const computed = new Set(patch?.nodes ?? []);
  const output = graph.nodes.find((n) => n.type === "output")?.id;
  // Les nœuds d'un sous-bloc (« bloc/nœud ») suivent le sous-bloc.
  const root = (id: string) => id.split("/")[0];
  const stale = (id: string) => !alive.has(root(id)) || computed.has(root(id));
  const resultStale = !output || computed.has(output);
  const entities = new Set(
    allNodes(graph).flatMap((n) => [n.config.entity_id, ...(n.config.entity_ids ?? [])]).filter(Boolean),
  );

  const frames: HistoryFrame[] = old.frames.map((frame, i) => {
    const fresh = patch?.frames[i];
    const ranges = without(frame.ranges, (key) => (key === "result" ? resultStale : stale(key.slice(0, key.lastIndexOf(".")))));
    const newRanges = fresh ? without(fresh.ranges, (key) => key === "result" && !resultStale) : {};
    return {
      t: frame.t,
      outputs: { ...without(frame.outputs, stale), ...fresh?.outputs },
      errors: { ...without(frame.errors, stale), ...fresh?.errors },
      result: resultStale ? (output ? (fresh?.result ?? null) : null) : frame.result,
      ranges: { ...ranges, ...newRanges },
      states: without({ ...frame.states, ...fresh?.states }, (id) => !entities.has(id)),
    };
  });

  const template = allNodes(graph).some((n) => n.type === "jinja");
  const warnings = [...old.warnings, ...(patch?.warnings ?? [])].filter((warning) =>
    warning.startsWith("Les templates") ? template : [...entities].some((id) => warning.endsWith(` ${id}`)),
  );
  return { ...old, frames, warnings: [...new Set(warnings)], fired: patch ? (patch.fired ?? old.fired) : old.fired };
}
