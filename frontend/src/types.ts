export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
}

export interface Hass {
  states: Record<string, HassEntity>;
  services: Record<string, Record<string, { name?: string; description?: string; fields?: Record<string, any> }>>;
  themes?: { darkMode?: boolean };
  callWS<T = any>(msg: Record<string, unknown>): Promise<T>;
}

export type PortType = "any" | "number" | "bool" | "text" | "list" | "exec";

export interface Port {
  id: string;
  label: string;
  type: PortType;
  kind: "value" | "exec";
  default: unknown;
  optional: boolean;
}

export interface Param {
  id: string;
  label: string;
  kind: string;
  default: any;
  options: { value: string; label: string }[] | null;
  help: string | null;
  /** Groupe de réglages communs à toutes les cartes. */
  shared: string | null;
}

export type Shared = Record<string, Record<string, any>>;

export interface NodeDef {
  type: string;
  category: string;
  label: string;
  description: string;
  inputs: Port[];
  outputs: Port[];
  params: Param[];
  variadic: PortType | null;
  platforms: string[] | null;
}

export interface Info {
  version: string;
  catalog: { categories: { id: string; label: string }[]; nodes: NodeDef[] };
  device_classes: Record<string, string[]>;
  state_classes: string[];
  shared: Shared;
}

export interface GraphNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  config: Record<string, any>;
}

export interface GraphEdge {
  id: string;
  source: string;
  sourceHandle: string;
  target: string;
  targetHandle: string;
}

export interface Graph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export type Platform = "sensor" | "binary_sensor" | "number" | "switch" | "button" | "select" | "text";

export interface FlowOptions {
  unit_of_measurement?: string | null;
  device_class?: string | null;
  state_class?: string | null;
  icon?: string | null;
  precision?: number | null;
  update_interval?: number | null;
  min?: number | null;
  max?: number | null;
  step?: number | null;
  mode?: string | null;
  options?: string[];
  min_length?: number | null;
  max_length?: number | null;
}

export interface Flow {
  id?: string;
  name: string;
  platform: Platform;
  options: FlowOptions;
  graph: Graph;
  entity_id?: string | null;
  state?: string | null;
  action_error?: string | null;
}

export interface HistoryFrame {
  t: number;
  outputs: Preview["outputs"];
  errors: Preview["errors"];
  result: Preview["result"];
  states: Record<string, PastState>;
  /** [moyenne, min, max] depuis l'image précédente, par « nœud.sortie » ou « result ». */
  ranges: Record<string, [number, number, number]>;
}

export interface PastState {
  state: string;
  unit: string | null;
}

export interface HistoryData {
  start: number;
  end: number;
  frames: HistoryFrame[];
  warnings: string[];
  /** Nœuds effectivement calculés par cette réponse. */
  nodes: string[];
}

export interface Preview {
  outputs: Record<string, Record<string, any>>;
  errors: Record<string, string>;
  result: { value?: any; has_value: boolean; available?: boolean; attributes?: Record<string, any> } | null;
  action_error: string | null;
  runtime_errors?: Record<string, string>;
}
