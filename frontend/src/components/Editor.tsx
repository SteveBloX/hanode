import {
  addEdge,
  Background,
  BackgroundVariant,
  type Connection,
  Controls,
  type Edge,
  type FinalConnectionState,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useEdgesState,
  useNodesState,
  useReactFlow,
} from "@xyflow/react";
import {
  Download,
  Menu,
  MoreVertical,
  PanelLeft,
  Plus,
  Redo2,
  RotateCcw,
  Save,
  ScrollText,
  Settings2,
  Trash2,
  Undo2,
  Upload,
  Copy,
  History,
  LayoutGrid,
  ArrowLeft,
  Blocks,
  ChevronRight,
  Unlink,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ago, callWS, CATEGORY_COLORS, cn, downloadJson, errorText, kindMeta, shortState, TYPE_COLORS, uid, useHass } from "../lib";
import type { Flow, Graph, GraphEdge, GraphNode, Info, NodeDef, PastState, PortType, Preview, Shared } from "../types";
import { Badge, Button, Dialog, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, Input, Switch, Tooltip } from "../ui";
import { defaultConfig, EditorContext, FlowNode, type HNode } from "./FlowNode";
import { formatTime, HistoryBar, useTimeline } from "./History";
import { PastStates } from "./pickers";
import { NodeSearch, Palette } from "./Palette";
import { RemovableEdge } from "./RemovableEdge";
import { DROP_ENTITY, type DropEntity } from "../entityDrag";
import { autoLayout } from "../layout";
import { getAt, logicOf, portsOf, prune, setAt } from "../subflow";
import { COMMENT_SIZE, CommentNode } from "./CommentNode";
import { Journal } from "./Journal";
import { Settings } from "./Settings";

const nodeTypes = { hanode: FlowNode, comment: CommentNode };

/** Type de rendu et taille d'un nœud du canevas. */
const appearance = (type: string, config: Record<string, any> = {}) =>
  type === "comment"
    ? { type: "comment" as const, width: config.width ?? COMMENT_SIZE.width, height: config.height ?? COMMENT_SIZE.height }
    : { type: "hanode" as const };
const edgeTypes = { removable: RemovableEdge };

const toRfNodes = (graph: Graph): HNode[] =>
  graph.nodes.map((node) => ({
    id: node.id,
    ...appearance(node.type, node.config),
    position: node.position,
    data: { type: node.type, config: node.config },
  }));

const toGraph = (nodes: HNode[], edges: Edge[]): Graph => ({
  nodes: nodes.map((node) => ({
    id: node.id,
    type: node.data.type,
    position: { x: Math.round(node.position.x), y: Math.round(node.position.y) },
    config:
      node.data.type === "comment"
        ? { ...node.data.config, width: Math.round(node.width!), height: Math.round(node.height!) }
        : node.data.config,
  })),
  edges: edges.map((edge) => ({
    id: edge.id,
    source: edge.source,
    sourceHandle: edge.sourceHandle!,
    target: edge.target,
    targetHandle: edge.targetHandle!,
  })),
});

export const snapshot = (flow: Pick<Flow, "name" | "options" | "graph" | "mode" | "folder">) =>
  JSON.stringify([flow.name, flow.options, flow.graph, flow.mode ?? null, flow.folder || null]);

function commonUnit(states: Record<string, PastState> | undefined) {
  const units = new Set(Object.values(states ?? {}).map((s) => s.unit));
  return units.size === 1 ? ([...units][0] ?? undefined) : undefined;
}

/** Une copie de nœud ne doit pas partager l'identité d'une sous-entité avec l'original. */
function freshUids(node: GraphNode): GraphNode {
  if (node.type === "sub_entity") return { ...node, config: { ...node.config, uid: uid() } };
  if (node.type === "subflow" && node.config.graph) {
    return { ...node, config: { ...node.config, graph: { ...node.config.graph, nodes: node.config.graph.nodes.map(freshUids) } } };
  }
  return node;
}

/** Valeurs des nœuds d'un sous-bloc ouvert : leurs identifiants sont préfixés par le chemin. */
function scopePreview(preview: Preview | null, prefix: string): Preview | null {
  if (!preview || !prefix) return preview;
  const cut = <T,>(record: Record<string, T>) =>
    Object.fromEntries(Object.entries(record ?? {}).filter(([key]) => key.startsWith(prefix)).map(([key, value]) => [key.slice(prefix.length), value]));
  return { ...preview, outputs: cut(preview.outputs), errors: cut(preview.errors), runtime_errors: cut(preview.runtime_errors ?? {}), result: null };
}

// Presse-papiers partagé entre les entités.
let clipboard: Graph | null = null;

function sourceType(defs: Record<string, NodeDef>, nodes: HNode[], nodeId: string, handle: string): PortType {
  const node = nodes.find((n) => n.id === nodeId);
  return defs[node?.data.type ?? ""]?.outputs.find((o) => o.id === handle)?.type ?? "any";
}

export interface EditorProps {
  info: Info;
  /** Catégories déjà utilisées dans la liste. */
  folders: string[];
  shared: Shared;
  /** Augmente à chaque enregistrement des réglages communs. */
  sharedVersion: number;
  onShared: (group: string, key: string, value: unknown) => void;
  /** Brouillon en cours (survit au changement d'entité). */
  flow: Flow;
  dirty: boolean;
  saving: boolean;
  onChange: (flow: Flow) => void;
  onSave: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onImport: (data: unknown) => void;
  onReset: () => void;
  /** Automatisations : activer ou désactiver tout de suite, et tester un déclencheur. */
  onEnable: (enabled: boolean) => void;
  onRun: (nodeId: string) => void;
  onToggleList: () => void;
  narrow: boolean;
  onMenu: () => void;
}

function EditorInner(props: EditorProps) {
  const { info, flow, dirty, saving, onChange, onSave, narrow } = props;
  const defs = useMemo(() => Object.fromEntries(info.catalog.nodes.map((d) => [d.type, d])), [info]);
  /** Chemin des sous-blocs ouverts depuis la racine du graphe. */
  const [path, setPath] = useState<string[]>([]);
  const inside = path.length > 0;
  const available = useMemo(
    () =>
      info.catalog.nodes.filter(
        (d) =>
          (!d.platforms || d.platforms.includes(flow.platform)) &&
          // Dans un sous-bloc : que des valeurs, avec entrées et sorties ; à la racine, pas de prises.
          (inside
            ? d.type !== "output" && ![...d.inputs, ...d.outputs].some((p) => p.kind === "exec")
            : d.type !== "sub_input" && d.type !== "sub_output"),
      ),
    [info, flow.platform, inside],
  );

  const [nodes, setNodes, onNodesChange] = useNodesState<HNode>(toRfNodes(flow.graph));
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>(flow.graph.edges);
  const { screenToFlowPosition, getInternalNode, fitView } = useReactFlow<HNode>();
  const wrapper = useRef<HTMLDivElement>(null);
  const [settings, setSettings] = useState(false);
  const [journal, setJournal] = useState(false);
  const [palette, setPalette] = useState(false);
  const automation = flow.platform === "automation";
  const [search, setSearch] = useState<null | { position?: { x: number; y: number }; from?: { node: string; handle: string; side: "source" | "target" } }>(null);
  const [preview, setPreview] = useState<Preview | null>(null);
  const [previewError, setPreviewError] = useState<string | null>(null);

  // `graph` est le niveau affiché ; `root` le graphe complet, sous-blocs compris.
  const graph = useMemo(() => toGraph(nodes, edges), [nodes, edges]);
  const root = useMemo(() => prune(setAt(flow.graph, path, graph)), [flow.graph, path, graph]);
  const graphKey = JSON.stringify(root);
  const rootRef = useRef(root);
  rootRef.current = root;
  const pathRef = useRef(path);
  pathRef.current = path;

  useEffect(() => {
    if (graphKey !== JSON.stringify(flow.graph)) onChange({ ...flow, graph: root });
  }, [graphKey]);

  /** Affiche le niveau `next` du graphe `from`. */
  const show = (from: Graph, next: string[]) => {
    const level = getAt(from, next) ?? { nodes: [], edges: [] };
    setPath(next);
    setNodes(toRfNodes(level));
    setEdges(level.edges);
    setTimeout(() => fitView({ maxZoom: 1, padding: 0.2 }), 50);
  };
  const open = useCallback((id: string) => show(rootRef.current, [...pathRef.current, id]), []);
  const crumbs = path.map((id, index) => getAt(root, path.slice(0, index))?.nodes.find((n) => n.id === id)?.config.name || "Sous-bloc");

  // --- Aperçu en direct ------------------------------------------------------
  const latest = useRef(flow);
  latest.current = { ...flow, graph: root };

  const refreshPreview = useCallback(async () => {
    const { id, platform, options, graph } = latest.current;
    try {
      setPreview(await callWS<Preview>({ type: "hanode/preview", flow: { id: id ?? null, platform, options, graph } }));
      setPreviewError(null);
    } catch (error) {
      setPreview(null);
      setPreviewError(errorText(error));
    }
  }, []);

  // La position des nœuds ne change pas le résultat.
  const logicKey = JSON.stringify([logicOf(root), flow.options, props.sharedVersion]);
  useEffect(() => {
    const timer = setTimeout(refreshPreview, 200);
    return () => clearTimeout(timer);
  }, [logicKey]);

  useEffect(() => {
    const timer = setInterval(() => document.visibilityState === "visible" && refreshPreview(), 2000);
    return () => clearInterval(timer);
  }, []);

  // --- Retour dans le temps ----------------------------------------------------
  const timeline = useTimeline(() => latest.current, logicKey, props.sharedVersion);
  const frame = timeline.frame;
  // Dans le passé, les nœuds montrent les valeurs de l'instant choisi.
  const prefix = path.map((id) => `${id}/`).join("");
  const shown = useMemo<Preview | null>(
    () => scopePreview(timeline.active ? frame && { ...frame, action_error: null } : preview, prefix),
    [timeline.active, frame, preview, prefix],
  );
  const selected = nodes.find((n) => n.selected && n.data.type !== "output");
  const selectedOutput = defs[selected?.data.type ?? ""]?.outputs.find((o) => o.kind === "value");
  const series =
    selected && selectedOutput
      ? {
          label: `${defs[selected.data.type].label} (${selectedOutput.label.toLowerCase()})`,
          key: `${prefix}${selected.id}.${selectedOutput.id}`,
          // Seule la lecture d'une entité a une unité connue.
          unit: selected.data.type === "entity" ? frame?.states[selected.data.config.entity_id]?.unit ?? undefined : undefined,
          pick: (f: { outputs: Preview["outputs"] }) => f.outputs[prefix + selected.id]?.[selectedOutput.id],
        }
      : {
          label: "Résultat",
          key: "result",
          // À défaut d'unité réglée, celle commune à toutes les entrées.
          unit: flow.options.unit_of_measurement || commonUnit(frame?.states),
          pick: (f: { result?: Preview["result"] }) => f.result?.value,
        };

  // --- Annuler / rétablir ----------------------------------------------------
  const history = useRef<{ past: string[]; future: string[]; current: string }>({ past: [], future: [], current: graphKey });
  const [, setHistoryVersion] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      const h = history.current;
      if (h.current === graphKey) return;
      h.past = [...h.past.slice(-99), h.current];
      h.future = [];
      h.current = graphKey;
      setHistoryVersion((v) => v + 1);
    }, 350);
    return () => clearTimeout(timer);
  }, [graphKey]);

  const travel = useCallback((direction: "undo" | "redo") => {
    const h = history.current;
    const from = direction === "undo" ? h.past : h.future;
    const next = from.pop();
    if (next === undefined) return;
    (direction === "undo" ? h.future : h.past).push(h.current);
    h.current = next;
    const restored: Graph = JSON.parse(next);
    let where = pathRef.current;
    while (where.length && !getAt(restored, where)) where = where.slice(0, -1);
    const level = getAt(restored, where)!;
    setPath(where);
    setNodes(toRfNodes(level));
    setEdges(level.edges);
    setHistoryVersion((v) => v + 1);
  }, []);

  // --- Ajout, copie, liens ---------------------------------------------------
  const center = () => {
    const box = wrapper.current!.getBoundingClientRect();
    return screenToFlowPosition({ x: box.x + box.width / 2, y: box.y + box.height / 2 });
  };

  const addNode = (
    type: string,
    position?: { x: number; y: number },
    from?: NonNullable<typeof search>["from"],
    config?: Record<string, any>,
  ) => {
    const def = defs[type];
    if (type === "output" && nodes.some((n) => n.data.type === "output")) return;
    // Identité stable d'une sous-entité, quel que soit l'endroit où l'on range le nœud.
    if (type === "sub_entity") config = { ...config, uid: uid() };
    if (type === "subflow" && !config?.graph) {
      config = {
        ...config,
        graph: {
          nodes: [
            { id: uid(), type: "sub_input", position: { x: 0, y: 40 }, config: { name: "Entrée" } },
            { id: uid(), type: "sub_output", position: { x: 520, y: 40 }, config: { name: "Sortie" } },
          ],
          edges: [],
        },
      };
    }
    const base = position ?? center();
    const offset = position ? 0 : (nodes.length % 6) * 24;
    const node: HNode = {
      id: uid(),
      ...appearance(type),
      position: { x: base.x - (position ? 0 : 128) + offset, y: base.y - (position ? 20 : 80) + offset },
      data: { type, config: { ...defaultConfig(def), ...config } },
      selected: true,
    };
    setNodes((current) => [...current.map((n) => ({ ...n, selected: false })), node]);
    if (!from) return;
    // Relie automatiquement le premier port compatible.
    const other = nodes.find((n) => n.id === from.node);
    const exec = from.handle === "exec" || defs[other?.data.type ?? ""]?.outputs.find((o) => o.id === from.handle)?.kind === "exec";
    const mine =
      from.side === "source"
        ? (def.inputs.find((i) => (i.kind === "exec") === exec)?.id ?? (!exec && def.variadic ? "in0" : undefined))
        : def.outputs.find((o) => (o.kind === "exec") === exec)?.id;
    if (!mine) return;
    connect(
      from.side === "source"
        ? { source: from.node, sourceHandle: from.handle, target: node.id, targetHandle: mine }
        : { source: node.id, sourceHandle: mine, target: from.node, targetHandle: from.handle },
      exec,
    );
  };

  const isExec = (nodeId: string, handle: string) =>
    defs[nodes.find((n) => n.id === nodeId)?.data.type ?? ""]?.outputs.find((o) => o.id === handle)?.kind === "exec";

  const connect = (connection: Connection, exec = isExec(connection.source, connection.sourceHandle!)) =>
    setEdges((current) =>
      addEdge(
        { ...connection, id: uid() },
        // Une entrée de valeur n'accepte qu'un lien : le nouveau remplace l'ancien.
        exec ? current : current.filter((e) => !(e.target === connection.target && e.targetHandle === connection.targetHandle)),
      ),
    );

  const isValidConnection = (connection: Connection | Edge) => {
    const { source, target, sourceHandle, targetHandle } = connection;
    if (!source || !target || !sourceHandle || !targetHandle || source === target) return false;
    const targetDef = defs[nodes.find((n) => n.id === target)?.data.type ?? ""];
    const execIn = targetDef?.inputs.find((i) => i.id === targetHandle)?.kind === "exec";
    if (!!isExec(source, sourceHandle) !== execIn) return false;
    // Pas de boucle : la cible ne doit pas déjà mener à la source.
    const stack = [target];
    const seen = new Set<string>();
    while (stack.length) {
      const current = stack.pop()!;
      if (current === source) return false;
      if (seen.has(current)) continue;
      seen.add(current);
      edges.filter((e) => e.source === current).forEach((e) => stack.push(e.target));
    }
    return true;
  };

  // Tirer le bout d'un fil le rebranche ; le lâcher dans le vide le supprime.
  const reconnecting = useRef<null | { done: boolean }>(null);
  const onReconnect = (old: Edge, connection: Connection) => {
    if (reconnecting.current) reconnecting.current.done = true;
    setEdges((current) => current.filter((e) => e.id !== old.id));
    connect(connection);
  };
  const onReconnectEnd = (_: unknown, edge: Edge) => {
    if (reconnecting.current && !reconnecting.current.done) {
      setEdges((current) => current.filter((e) => e.id !== edge.id));
    }
    reconnecting.current = null;
  };

  const onConnectEnd = (event: MouseEvent | TouchEvent, state: FinalConnectionState) => {
    if (reconnecting.current) return;
    if (state.isValid || state.toNode || !state.fromNode || !state.fromHandle) return;
    const point = "changedTouches" in event ? event.changedTouches[0] : event;
    setSearch({
      position: screenToFlowPosition({ x: point.clientX, y: point.clientY }),
      from: { node: state.fromNode.id, handle: state.fromHandle.id!, side: state.fromHandle.type },
    });
  };

  const copy = (ids: string[]) => {
    const picked = graph.nodes.filter((n) => ids.includes(n.id) && n.type !== "output");
    const keep = new Set(picked.map((n) => n.id));
    return structuredClone({ nodes: picked, edges: graph.edges.filter((e) => keep.has(e.source) && keep.has(e.target)) });
  };

  const paste = (source: Graph) => {
    const allowed = source.nodes.filter((n) => available.some((d) => d.type === n.type));
    const ids = new Map<string, string>(allowed.map((n) => [n.id, uid()]));
    const added: GraphNode[] = allowed.map((n) => ({
      ...freshUids(structuredClone(n)),
      id: ids.get(n.id)!,
      position: { x: n.position.x + 32, y: n.position.y + 32 },
    }));
    setNodes((current) => [
      ...current.map((n) => ({ ...n, selected: false })),
      ...toRfNodes({ nodes: added, edges: [] }).map((n) => ({ ...n, selected: true })),
    ]);
    setEdges((current) => [
      ...current,
      ...source.edges
        .filter((e) => ids.has(e.source) && ids.has(e.target))
        .map((e) => ({ ...e, id: uid(), source: ids.get(e.source)!, target: ids.get(e.target)! })),
    ]);
  };

  /** Range les nœuds en colonnes ; Ctrl+Z annule. */
  const tidyUp = () => {
    // Les commentaires restent où on les a posés.
    const boxes = nodes.filter((node) => node.data.type !== "comment").map((node) => {
      const internal = getInternalNode(node.id);
      const bounds = internal?.internals.handleBounds;
      const handles = [...(bounds?.source ?? []), ...(bounds?.target ?? [])];
      return {
        id: node.id,
        ...node.position,
        width: internal?.measured.width ?? 256,
        height: internal?.measured.height ?? 150,
        ports: Object.fromEntries(handles.map((h) => [h.id!, h.y])),
      };
    });
    const positions = autoLayout(boxes, graph.edges);
    setNodes((current) => current.map((n) => ({ ...n, position: positions[n.id] ?? n.position })));
    // Après le rendu des nouvelles positions.
    setTimeout(() => fitView({ maxZoom: 1, padding: 0.2, duration: 300 }), 50);
  };

  const selectedIds = () => nodes.filter((n) => n.selected).map((n) => n.id);

  const keys = useRef<(event: KeyboardEvent) => void>(() => {});
  keys.current = (event) => {
    const mod = event.ctrlKey || event.metaKey;
    const key = event.key.toLowerCase();
    if (mod && key === "s") {
      event.preventDefault();
      if (dirty) onSave();
      return;
    }
    const element = event.target as HTMLElement;
    if (element.closest("input, textarea, select, [role=dialog], [role=menu], [role=listbox]")) return;
    if (mod && key === "z") travel(event.shiftKey ? "redo" : "undo");
    else if (mod && key === "y") travel("redo");
    else if (mod && key === "c") clipboard = copy(selectedIds());
    else if (mod && key === "v" && clipboard) paste(clipboard);
    else if (mod && key === "d") paste(copy(selectedIds()));
    else if (event.key === "Tab" && element === document.body) setSearch({});
    else return;
    event.preventDefault();
  };

  useEffect(() => {
    const listener = (event: KeyboardEvent) => keys.current(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  /** Dépôt depuis la palette : le nœud se place sous le pointeur. */
  const dropNode = (type: string, x: number, y: number) => {
    if (!wrapper.current?.contains(document.elementFromPoint(x, y))) return;
    const point = screenToFlowPosition({ x, y });
    addNode(type, { x: point.x - 128, y: point.y - 20 });
  };

  // Une entité glissée depuis la liste devient un nœud « Entité » prérempli.
  useEffect(() => {
    const drop = (event: Event) => {
      const { entityId, x, y } = (event as CustomEvent<DropEntity>).detail;
      if (entityId === flow.entity_id || !wrapper.current?.contains(document.elementFromPoint(x, y))) return;
      const point = screenToFlowPosition({ x, y });
      addNode("entity", { x: point.x - 128, y: point.y - 20 }, undefined, { entity_id: entityId });
    };
    window.addEventListener(DROP_ENTITY, drop);
    return () => window.removeEventListener(DROP_ENTITY, drop);
  });

  // --- Regrouper la sélection en sous-bloc ------------------------------------
  const picked = nodes.filter((n) => n.selected);
  const groupable =
    picked.length > 0 &&
    picked.every(
      (n) => n.data.type !== "output" && n.data.type !== "sub_input" && n.data.type !== "sub_output" &&
        !(defs[n.data.type]?.inputs ?? []).concat(defs[n.data.type]?.outputs ?? []).some((p) => p.kind === "exec"),
    );

  const group = () => {
    const ids = new Set(picked.map((n) => n.id));
    const view = toGraph(picked, []);
    const left = Math.min(...picked.map((n) => n.position.x));
    const right = Math.max(...picked.map((n) => n.position.x + (n.width ?? 256)));
    const top = Math.min(...picked.map((n) => n.position.y));
    const typeOf = (id: string) => nodes.find((n) => n.id === id)?.data.type ?? "";
    const inputName = (target: string, handle: string) => {
      const index = /^in(\d+)$/.exec(handle)?.[1];
      return defs[typeOf(target)]?.inputs.find((i) => i.id === handle)?.label || (index ? String.fromCharCode(65 + Number(index)) : handle);
    };

    const extra: GraphNode[] = [];
    const innerEdges: GraphEdge[] = edges.filter((e) => ids.has(e.source) && ids.has(e.target)) as GraphEdge[];
    const feeding = new Map<string, string>();
    const feeds = new Map<string, string>();
    const wiredIn: { id: string; source: string; sourceHandle: string }[] = [];
    const wiredOut: { id: string; target: string; targetHandle: string }[] = [];
    for (const e of edges) {
      const from = ids.has(e.source);
      const to = ids.has(e.target);
      if (!from && to) {
        const key = `${e.source}|${e.sourceHandle}`;
        let id = feeding.get(key);
        if (!id) {
          id = uid();
          feeding.set(key, id);
          extra.push({ id, type: "sub_input", position: { x: left - 320, y: top + (feeding.size - 1) * 100 }, config: { name: inputName(e.target, e.targetHandle!) } });
          wiredIn.push({ id, source: e.source, sourceHandle: e.sourceHandle! });
        }
        innerEdges.push({ id: uid(), source: id, sourceHandle: "value", target: e.target, targetHandle: e.targetHandle! });
      } else if (from && !to) {
        const key = `${e.source}|${e.sourceHandle}`;
        let id = feeds.get(key);
        if (!id) {
          id = uid();
          feeds.set(key, id);
          extra.push({ id, type: "sub_output", position: { x: right + 120, y: top + (feeds.size - 1) * 100 }, config: { name: defs[typeOf(e.source)]?.label ?? "Sortie" } });
          innerEdges.push({ id: uid(), source: e.source, sourceHandle: e.sourceHandle!, target: id, targetHandle: "value" });
        }
        wiredOut.push({ id, target: e.target, targetHandle: e.targetHandle! });
      }
    }

    const blockId = uid();
    const block: HNode = {
      id: blockId,
      ...appearance("subflow"),
      position: { x: Math.round(left), y: Math.round(top) },
      data: { type: "subflow", config: { name: "Sous-bloc", graph: { nodes: [...view.nodes, ...extra], edges: innerEdges } } },
      selected: true,
    };
    setNodes((current) => [...current.filter((n) => !ids.has(n.id)).map((n) => ({ ...n, selected: false })), block]);
    setEdges((current) => [
      ...current.filter((e) => !ids.has(e.source) && !ids.has(e.target)),
      ...wiredIn.map((w) => ({ id: uid(), source: w.source, sourceHandle: w.sourceHandle, target: blockId, targetHandle: w.id })),
      ...wiredOut.map((w) => ({ id: uid(), source: blockId, sourceHandle: w.id, target: w.target, targetHandle: w.targetHandle })),
    ]);
  };

  /** Sort les nœuds des sous-blocs sélectionnés et rebranche leurs liens. */
  const ungroup = () => {
    const blocks = picked.filter((n) => n.data.type === "subflow");
    let nextNodes: HNode[] = nodes.filter((n) => !blocks.some((b) => b.id === n.id)).map((n) => ({ ...n, selected: false }));
    let nextEdges: Edge[] = [...edges];
    for (const block of blocks) {
      const inner: Graph = block.data.config.graph ?? { nodes: [], edges: [] };
      const kind = (id: string) => inner.nodes.find((n) => n.id === id)?.type;
      const body = inner.nodes.filter((n) => n.type !== "sub_input" && n.type !== "sub_output");
      const ids = new Map(body.map((n) => [n.id, uid()]));
      const left = Math.min(...body.map((n) => n.position.x));
      const top = Math.min(...body.map((n) => n.position.y));
      const added: HNode[] = body.map((n) => ({
        id: ids.get(n.id)!,
        ...appearance(n.type, n.config),
        position: { x: Math.round(block.position.x + n.position.x - left), y: Math.round(block.position.y + n.position.y - top) },
        data: { type: n.type, config: structuredClone(n.config) },
        selected: true,
      }));
      const outerIn = nextEdges.filter((e) => e.target === block.id);
      const outerOut = nextEdges.filter((e) => e.source === block.id);
      nextEdges = nextEdges.filter((e) => e.target !== block.id && e.source !== block.id);
      const link = (source: string, sourceHandle: string, target: string, targetHandle: string): Edge => ({ id: uid(), source, sourceHandle, target, targetHandle });
      const created: Edge[] = [];
      for (const e of inner.edges) {
        if (ids.has(e.source) && ids.has(e.target)) created.push(link(ids.get(e.source)!, e.sourceHandle, ids.get(e.target)!, e.targetHandle));
      }
      for (const wire of outerIn) {
        for (const e of inner.edges.filter((x) => x.source === wire.targetHandle && kind(x.source) === "sub_input")) {
          if (ids.has(e.target)) created.push(link(wire.source, wire.sourceHandle!, ids.get(e.target)!, e.targetHandle));
          // Entrée reliée directement à une sortie : le fil passe tout droit.
          else if (kind(e.target) === "sub_output") {
            for (const out of outerOut.filter((x) => x.sourceHandle === e.target)) created.push(link(wire.source, wire.sourceHandle!, out.target, out.targetHandle!));
          }
        }
      }
      for (const wire of outerOut) {
        for (const e of inner.edges.filter((x) => x.target === wire.sourceHandle && kind(x.target) === "sub_output" && ids.has(x.source))) {
          created.push(link(ids.get(e.source)!, e.sourceHandle, wire.target, wire.targetHandle!));
        }
      }
      nextNodes = [...nextNodes, ...added];
      nextEdges = [...nextEdges, ...created];
    }
    setNodes(nextNodes);
    setEdges(nextEdges);
  };

  const duplicate = useCallback((id: string) => paste(copy([id])), [graphKey]);
  // Seuls les capteurs et les nombres portent une unité.
  const unit = flow.platform === "sensor" || flow.platform === "number" ? flow.options.unit_of_measurement : null;
  const canRun = automation && !!flow.id && !dirty;
  const context = useMemo(
    () => ({
      defs,
      preview: shown,
      duplicate,
      unit,
      shared: props.shared,
      setShared: props.onShared,
      run: automation ? { available: canRun, trigger: props.onRun } : undefined,
      open,
    }),
    [defs, shown, duplicate, unit, props.shared, automation, canRun, open],
  );

  const styledEdges = useMemo(
    () =>
      edges.map((edge) => {
        const type = sourceType(defs, nodes, edge.source, edge.sourceHandle!);
        return { ...edge, type: "removable", animated: type === "exec", style: { stroke: TYPE_COLORS[type] } };
      }),
    [edges, defs, nodes.map((n) => n.id).join()],
  );

  const dark = useHass((hass) => !!hass.themes?.darkMode);
  const state = useHass((hass) => (flow.entity_id ? hass.states[flow.entity_id] : undefined));
  const PlatformIcon = kindMeta(flow.platform).icon;
  const file = useRef<HTMLInputElement>(null);
  const [confirm, setConfirm] = useState<null | "delete" | "reset">(null);
  const problem = previewError ?? preview?.action_error;

  return (
    <EditorContext.Provider value={context}>
    <PastStates.Provider value={timeline.active ? (frame?.states ?? {}) : null}>
      <div className="flex h-full min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-2 sm:px-3">
          {narrow && (
            <Button variant="ghost" size="icon" onClick={props.onMenu} title="Menu Home Assistant">
              <Menu />
            </Button>
          )}
          <Button variant="ghost" size="icon" onClick={props.onToggleList} title={automation ? "Liste des automatisations" : "Liste des entités"}>
            <PanelLeft />
          </Button>
          <PlatformIcon className="hidden size-4 shrink-0 text-muted-foreground sm:block" />
          <Input
            className="h-8 w-32 min-w-0 shrink border-transparent px-2 text-base font-semibold shadow-none hover:border-input sm:w-64"
            value={flow.name}
            onChange={(event) => onChange({ ...flow, name: event.target.value })}
          />
          <div className="hidden min-w-0 items-center gap-2 lg:flex">
            {automation ? (
              flow.id ? (
                <span className="truncate text-sm text-muted-foreground">
                  {flow.enabled === false ? "Désactivée" : flow.last_triggered ? `Dernière exécution ${ago(flow.last_triggered)}` : "Aucune exécution"}
                </span>
              ) : (
                <Badge>brouillon</Badge>
              )
            ) : flow.entity_id ? (
              <>
                <Badge className="truncate font-mono">{flow.entity_id}</Badge>
                <span className="truncate text-sm text-muted-foreground">
                  {state ? shortState(state.state, state.attributes.unit_of_measurement) : "désactivée"}
                </span>
              </>
            ) : (
              <Badge>brouillon</Badge>
            )}
          </div>
          <div className="ml-auto flex items-center gap-1">
            <Tooltip label="Annuler (Ctrl+Z)">
              <Button variant="ghost" size="icon" className="hidden sm:inline-flex" disabled={!history.current.past.length} onClick={() => travel("undo")}>
                <Undo2 />
              </Button>
            </Tooltip>
            <Tooltip label="Rétablir (Ctrl+Y)">
              <Button variant="ghost" size="icon" className="hidden sm:inline-flex" disabled={!history.current.future.length} onClick={() => travel("redo")}>
                <Redo2 />
              </Button>
            </Tooltip>
            {automation && flow.id && (
              <>
                <Tooltip label={flow.enabled === false ? "Activer l'automatisation" : "Désactiver l'automatisation"}>
                  <span className="mr-1 flex items-center">
                    <Switch aria-label="Activée" checked={flow.enabled !== false} onCheckedChange={props.onEnable} />
                  </span>
                </Tooltip>
                <Button variant="outline" size="sm" onClick={() => setJournal(true)}>
                  <ScrollText />
                  <span className="hidden md:inline">Journal</span>
                </Button>
              </>
            )}
            <Button variant="outline" size="sm" onClick={() => setSettings(true)}>
              <Settings2 />
              <span className="hidden md:inline">Réglages</span>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreVertical />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onSelect={props.onDuplicate}>
                  <Copy /> {automation ? "Dupliquer l'automatisation" : "Dupliquer l'entité"}
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => downloadJson(flow.name, { name: flow.name, platform: flow.platform, options: flow.options, mode: flow.mode, graph: root })}>
                  <Download /> Exporter en JSON
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => file.current?.click()}>
                  <Upload /> Importer un JSON
                </DropdownMenuItem>
                {!automation && (
                  <DropdownMenuItem disabled={!flow.id} onSelect={() => setConfirm("reset")}>
                    <RotateCcw /> Vider la mémoire
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem className="text-destructive" onSelect={() => setConfirm("delete")}>
                  <Trash2 /> Supprimer
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button size="sm" disabled={!dirty || saving} onClick={onSave} title="Ctrl+S">
              <Save />
              <span className="hidden sm:inline">{saving ? "Enregistrement…" : flow.id ? "Enregistrer" : "Créer"}</span>
            </Button>
          </div>
          <input
            ref={file}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={async (event) => {
              const picked = event.target.files?.[0];
              event.target.value = "";
              if (picked) props.onImport(await picked.text());
            }}
          />
        </header>

        <div className="flex min-h-0 flex-1">
          <Palette info={info} nodes={available} onAdd={(type) => addNode(type)} onDrop={dropNode} className={cn("hidden md:flex", palette && "flex")} />
          <div ref={wrapper} className="relative min-w-0 flex-1">
            <ReactFlow
              nodes={nodes}
              edges={styledEdges}
              nodeTypes={nodeTypes}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={(connection) => connect(connection)}
              onConnectEnd={onConnectEnd}
              edgeTypes={edgeTypes}
              onReconnect={onReconnect}
              reconnectRadius={22}
              onReconnectStart={() => (reconnecting.current = { done: false })}
              onReconnectEnd={onReconnectEnd}
              isValidConnection={isValidConnection}
              fitView
              fitViewOptions={{ maxZoom: 1, padding: 0.2 }}
              deleteKeyCode={["Backspace", "Delete"]}
              colorMode={dark ? "dark" : "light"}
              minZoom={0.2}
              maxZoom={1.75}
            >
              <Background variant={BackgroundVariant.Dots} gap={20} size={1.5} color="hsl(var(--dot))" />
              <Controls showInteractive={false} />
              {!narrow && !timeline.active && (
                <MiniMap pannable zoomable nodeColor={(node) => CATEGORY_COLORS[defs[(node as HNode).data.type]?.category] ?? "#888"} />
              )}
            </ReactFlow>
            <div className="absolute left-3 top-3 flex flex-wrap gap-2">
              {inside && (
                <div className="flex items-center gap-1 rounded-md border bg-card px-1 text-sm shadow-sm">
                  <Button variant="ghost" size="sm" title="Remonter d'un niveau" onClick={() => show(root, path.slice(0, -1))}>
                    <ArrowLeft /> Retour
                  </Button>
                  <button type="button" className="rounded px-1 text-muted-foreground hover:text-foreground" onClick={() => show(root, [])}>
                    {automation ? "Automatisation" : "Entité"}
                  </button>
                  {crumbs.map((name, index) => (
                    <span key={index} className="flex items-center gap-1">
                      <ChevronRight className="size-3.5 text-muted-foreground" />
                      <button
                        type="button"
                        className={cn("max-w-40 truncate rounded px-1", index === crumbs.length - 1 ? "font-medium" : "text-muted-foreground hover:text-foreground")}
                        onClick={() => show(root, path.slice(0, index + 1))}
                      >
                        {name}
                      </button>
                    </span>
                  ))}
                </div>
              )}
              <Button variant="outline" size="sm" onClick={() => setSearch({})}>
                <Plus /> Nœud
              </Button>
              <Button variant="outline" size="sm" className="md:hidden" onClick={() => setPalette((v) => !v)}>
                Palette
              </Button>
              <Button
                variant={timeline.active ? "default" : "outline"}
                size="sm"
                aria-pressed={timeline.active}
                onClick={timeline.active ? timeline.close : timeline.open}
              >
                <History /> <span className="hidden sm:inline">Historique</span>
              </Button>
              <Button variant="outline" size="sm" title="Ranger les nœuds automatiquement" onClick={tidyUp}>
                <LayoutGrid /> <span className="hidden sm:inline">Ranger</span>
              </Button>
              <Button variant="outline" size="sm" disabled={!groupable} title="Regrouper les nœuds sélectionnés en un sous-bloc" onClick={group}>
                <Blocks /> <span className="hidden sm:inline">Regrouper</span>
              </Button>
              {picked.some((n) => n.data.type === "subflow") && (
                <Button variant="outline" size="sm" title="Sortir les nœuds du sous-bloc sélectionné" onClick={ungroup}>
                  <Unlink /> <span className="hidden sm:inline">Dégrouper</span>
                </Button>
              )}
            </div>
            {timeline.active && (
              <>
                <div className="pointer-events-none absolute inset-0 border-2 border-amber-500" />
                <div className="pointer-events-none absolute right-3 top-14 rounded-md sm:top-3 bg-amber-500 px-2 py-1 text-xs font-medium text-black">
                  Passé · {formatTime(frame?.t ?? timeline.cursor)}
                </div>
              </>
            )}
            {problem && (
              <div className="absolute bottom-3 left-1/2 max-w-[80%] -translate-x-1/2 rounded-md border border-destructive bg-card px-3 py-2 text-xs text-destructive shadow-md">
                {problem}
              </div>
            )}
          </div>
        </div>
        {timeline.active && (
          <HistoryBar
            timeline={timeline}
            series={series}
            labelOf={(id) => {
              const node = getAt(root, [])?.nodes.find((n) => n.id === id);
              return (node && (node.config.note || defs[node.type]?.label)) || id;
            }}
          />
        )}
      </div>

      <NodeSearch
        open={search !== null}
        onClose={() => setSearch(null)}
        info={info}
        nodes={available}
        onAdd={(type) => {
          addNode(type, search?.position, search?.from);
          setSearch(null);
        }}
      />
      <Journal open={journal} onClose={() => setJournal(false)} automationId={flow.id} name={flow.name} />
      <Settings open={settings} onClose={() => setSettings(false)} flow={flow} info={info} folders={props.folders} onChange={(patch) => onChange({ ...flow, graph: root, ...patch })} />
      <Dialog
        open={confirm !== null}
        onOpenChange={(open) => !open && setConfirm(null)}
        title={confirm === "delete" ? `Supprimer « ${flow.name} » ?` : "Vider la mémoire ?"}
        description={
          confirm === "delete"
            ? automation
              ? "L'automatisation et son graphe seront définitivement supprimés."
              : "L'entité et son graphe seront définitivement supprimés."
            : "Intégrales, compteurs et valeurs mémorisées repartiront de zéro."
        }
      >
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setConfirm(null)}>
            Annuler
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              (confirm === "delete" ? props.onDelete : props.onReset)();
              setConfirm(null);
            }}
          >
            {confirm === "delete" ? "Supprimer" : "Vider"}
          </Button>
        </div>
      </Dialog>
    </PastStates.Provider>
    </EditorContext.Provider>
  );
}

export function Editor(props: EditorProps) {
  return (
    <ReactFlowProvider>
      <EditorInner {...props} />
    </ReactFlowProvider>
  );
}
