/* Rangement en colonnes, de gauche à droite, en suivant l'ordre des prises. */

export interface LayoutNode {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  /** Hauteur de chaque prise par rapport au haut du nœud. */
  ports: Record<string, number>;
}

export interface LayoutEdge {
  source: string;
  sourceHandle: string;
  target: string;
  targetHandle: string;
}

const GAP_X = 80;
const GAP_Y = 24;
const GAP_COMPONENT = 64;

export function autoLayout(nodes: LayoutNode[], edges: LayoutEdge[]): Record<string, { x: number; y: number }> {
  if (!nodes.length) return {};
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const incoming = new Map(nodes.map((n) => [n.id, [] as LayoutEdge[]]));
  const outgoing = new Map(nodes.map((n) => [n.id, [] as LayoutEdge[]]));
  for (const edge of edges) {
    if (!byId.has(edge.source) || !byId.has(edge.target)) continue;
    incoming.get(edge.target)!.push(edge);
    outgoing.get(edge.source)!.push(edge);
  }

  // Groupes de nœuds reliés entre eux, dans leur ordre vertical actuel.
  const seen = new Set<string>();
  const components: LayoutNode[][] = [];
  for (const start of [...nodes].sort((a, b) => a.y - b.y || a.x - b.x)) {
    if (seen.has(start.id)) continue;
    const group: LayoutNode[] = [];
    const stack = [start.id];
    seen.add(start.id);
    while (stack.length) {
      const id = stack.pop()!;
      group.push(byId.get(id)!);
      for (const next of [...incoming.get(id)!.map((e) => e.source), ...outgoing.get(id)!.map((e) => e.target)]) {
        if (!seen.has(next)) {
          seen.add(next);
          stack.push(next);
        }
      }
    }
    components.push(group);
  }
  // Les nœuds isolés passent après les graphes.
  components.sort((a, b) => Number(a.length === 1) - Number(b.length === 1));

  const left = Math.min(...nodes.map((n) => n.x));
  let top = Math.min(...nodes.map((n) => n.y));
  const result: Record<string, { x: number; y: number }> = {};

  for (const group of components) {
    // Colonne : au plus tôt, puis chaque source est rapprochée de ce qu'elle alimente.
    const rank = new Map<string, number>();
    const depth = (id: string): number => {
      if (!rank.has(id)) rank.set(id, Math.max(0, ...incoming.get(id)!.map((e) => depth(e.source) + 1)));
      return rank.get(id)!;
    };
    group.forEach((n) => depth(n.id));
    for (const n of [...group].sort((a, b) => rank.get(b.id)! - rank.get(a.id)!)) {
      const next = outgoing.get(n.id)!.map((e) => rank.get(e.target)!);
      if (next.length) rank.set(n.id, Math.min(...next) - 1);
    }

    const columns: LayoutNode[][] = Array.from({ length: Math.max(...rank.values()) + 1 }, () => []);
    group.forEach((n) => columns[rank.get(n.id)!].push(n));

    // Ordre, de la droite vers la gauche : suit les prises des nœuds alimentés (évite les croisements).
    const order = new Map<string, number>();
    for (let c = columns.length - 1; c >= 0; c--) {
      const key = (n: LayoutNode) => {
        const targets = outgoing
          .get(n.id)!
          .map((e) => order.get(e.target)! * 10000 + (byId.get(e.target)!.ports[e.targetHandle] ?? 0));
        return targets.length ? Math.min(...targets) : 1e9 + n.y;
      };
      columns[c].sort((a, b) => key(a) - key(b));
      columns[c].forEach((n, i) => order.set(n.id, i));
    }

    // Hauteur, de la gauche vers la droite : chaque nœud s'aligne sur ses entrées.
    let x = left;
    let bottom = top;
    const placed: Record<string, number> = {};
    for (const column of columns) {
      let free = top;
      for (const n of column) {
        const wanted = incoming
          .get(n.id)!
          .map((e) => placed[e.source] + (byId.get(e.source)!.ports[e.sourceHandle] ?? 0) - (n.ports[e.targetHandle] ?? 0));
        const y = Math.max(free, wanted.length ? wanted.reduce((a, b) => a + b) / wanted.length : free);
        placed[n.id] = y;
        result[n.id] = { x: Math.round(x), y: Math.round(y) };
        free = y + n.height + GAP_Y;
        bottom = Math.max(bottom, y + n.height);
      }
      x += Math.max(0, ...column.map((n) => n.width)) + GAP_X;
    }
    top = bottom + GAP_COMPONENT;
  }
  return result;
}
