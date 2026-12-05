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

/** Une automatisation s'édite comme une entité : même graphe, autres nœuds. */
export type FlowKind = Platform | "automation";

export type AutomationMode = "single" | "restart" | "parallel";

export interface FlowOptions {
  unit_of_measurement?: string | null;
  device_class?: string | null;
  state_class?: string | null;
  icon?: string | null;
  /** Appareil Home Assistant auquel rattacher l'entité. */
  device_id?: string | null;
  precision?: number | null;
  update_interval?: number | null;
  /** Délai minimum entre deux écritures de l'état (carte SD). */
  write_interval?: number | null;
  min?: number | null;
  max?: number | null;
  step?: number | null;
  mode?: string | null;
  options?: string[];
  min_length?: number | null;
  max_length?: number | null;
}

export interface SubEntity {
  key: string;
  name: string;
  kind: "sensor" | "binary_sensor";
  unit: string | null;
  expose: boolean;
  entity_id: string | null;
}

export interface Flow {
  id?: string;
  name: string;
  /** Catégorie choisie pour ranger la liste. */
  folder?: string | null;
  platform: FlowKind;
  options: FlowOptions;
  graph: Graph;
  entity_id?: string | null;
  /** Sous-entités publiées par les nœuds « Sortie d'entité secondaire ». */
  sub_entities?: SubEntity[];
  state?: string | null;
  action_error?: string | null;
  /** Automatisations seulement. */
  mode?: AutomationMode;
  enabled?: boolean;
  /** Horodatage (s) du dernier déclenchement. */
  last_triggered?: number | null;
}

export interface JournalEntry {
  t: number;
  trigger: string;
  status: "running" | "ok" | "error" | "skipped" | "interrupted";
  error: string | null;
  steps: string[];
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

export interface SimulatedRun {
  t: number;
  trigger: string;
  actions: ({ service: string; targets: string[]; data: Record<string, unknown> } | { wait: number })[];
  trace: string[];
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
  /** Automatisations : déclenchements simulés et ce qu'ils auraient fait. */
  fired?: SimulatedRun[] | null;
}

export interface Preview {
  outputs: Record<string, Record<string, any>>;
  errors: Record<string, string>;
  result: { value?: any; has_value: boolean; available?: boolean; attributes?: Record<string, any> } | null;
  action_error: string | null;
  runtime_errors?: Record<string, string>;
}
