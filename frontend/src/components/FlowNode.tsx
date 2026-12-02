import {
  Handle,
  type Node,
  type NodeProps,
  Position,
  useReactFlow,
  useStore,
  useUpdateNodeInternals,
} from "@xyflow/react";
import { AlertTriangle, ChevronDown, ChevronUp, Copy, Play, Plus, StickyNote, X } from "lucide-react";
import { createContext, memo, useContext, useEffect, useRef, useState } from "react";
import { CATEGORY_COLORS, cn, formatValue, isDuration, TYPE_COLORS, useHass, withUnit } from "../lib";
import { portsOf } from "../subflow";
import { UnitSelect } from "./UnitSelect";
import type { NodeDef, Param, Port, PortType, Preview, Shared } from "../types";
import { BareTextarea, Button, Input, NumberInput, Select, Switch, Textarea, Tooltip } from "../ui";
import { NodeIcon } from "./NodeIcon";
import { AttributePicker, EntitiesPicker, EntityPicker, ServicePicker } from "./pickers";

export type HNode = Node<{ type: string; config: Record<string, any> }, "hanode" | "comment">;

export const EditorContext = createContext<{
  defs: Record<string, NodeDef>;
  preview: Preview | null;
  duplicate: (id: string) => void;
  /** Unité réglée sur l'entité, affichée avec le résultat. */
  unit?: string | null;
  shared: Shared;
  setShared: (group: string, key: string, value: any) => void;
  /** Automatisations : lance les actions d'un déclencheur (seulement une fois enregistré). */
  run?: { available: boolean; trigger: (nodeId: string) => void };
  /** Ouvre un sous-bloc pour le modifier. */
  open?: (nodeId: string) => void;
}>({ defs: {}, preview: null, duplicate: () => {}, shared: {}, setShared: () => {} });

export const defaultConfig = (def: NodeDef): Record<string, any> => ({
  ...Object.fromEntries(def.params.map((p) => [p.id, structuredClone(p.default)])),
  ...Object.fromEntries(def.inputs.filter((i) => i.default !== null).map((i) => [i.id, i.default])),
});

function PortHandle({ id, type, side }: { id: string; type: PortType; side: "in" | "out" }) {
  return (
    <Handle
      id={id}
      type={side === "in" ? "target" : "source"}
      position={side === "in" ? Position.Left : Position.Right}
      className={cn(type === "exec" && "exec")}
      style={{ background: TYPE_COLORS[type] }}
    />
  );
}

const compactInput = "nodrag h-7 px-2 text-xs";

function InputRow({
  port,
  connected,
  value,
  onChange,
  label,
  literal,
  live,
}: {
  port: Pick<Port, "id" | "type" | "default" | "optional">;
  /** Entrée libre : une valeur peut être saisie à la place d'un lien. */
  literal?: boolean;
  connected: boolean;
  value: any;
  onChange?: (value: any) => void;
  label: string;
  /** Valeur actuelle du fil branché sur cette entrée. */
  live?: { value: unknown };
}) {
  const editable = !connected && onChange && (literal || (port.default !== null && port.default !== undefined));
  return (
    <div className="relative flex min-h-7 items-center gap-2 px-3">
      <PortHandle id={port.id} type={port.type} side="in" />
      <span className={cn("shrink-0 text-xs", port.optional && "text-muted-foreground")}>{label}</span>
      {connected && live && (
        <span
          className={cn(
            "ml-auto min-w-0 max-w-32 truncate rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[11px]",
            (live.value === null || live.value === undefined) && "italic text-muted-foreground",
          )}
          title={formatValue(live.value)}
        >
          {formatValue(live.value)}
        </span>
      )}
      {editable &&
        (port.type === "number" ? (
          <NumberInput
            className={cn(compactInput, "ml-auto w-24 text-right")}
            placeholder={literal ? "valeur" : undefined}
            value={value}
            onChange={(next) => onChange(next ?? undefined)}
          />
        ) : literal && port.type === "bool" ? (
          <Select
            className="nodrag ml-auto h-7 w-24 px-2 text-xs"
            value={value ?? ""}
            onChange={(next) => onChange(next || undefined)}
            options={[
              { value: "", label: "—" },
              { value: "true", label: "vrai" },
              { value: "false", label: "faux" },
            ]}
          />
        ) : (
          <Input
            className={cn(compactInput, "ml-auto w-28")}
            placeholder={literal ? "valeur" : undefined}
            value={value ?? ""}
            onChange={(event) => onChange(literal ? event.target.value || undefined : event.target.value)}
          />
        ))}
    </div>
  );
}

function OutputRow({ port, value, hasPreview }: { port: Port; value: unknown; hasPreview: boolean }) {
  return (
    <div className="relative flex min-h-7 items-center justify-end gap-2 px-3">
      {port.kind === "value" && hasPreview && (
        <span
          className={cn(
            "mr-auto max-w-40 truncate rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[11px]",
            (value === null || value === undefined) && "italic text-muted-foreground",
          )}
          title={formatValue(value)}
        >
          {formatValue(value)}
        </span>
      )}
      <span className="text-xs">{port.label}</span>
      <PortHandle id={port.id} type={port.type} side="out" />
    </div>
  );
}

interface ParamProps {
  nodeId: string;
  param: Param;
  config: Record<string, any>;
  set: (key: string, value: any) => void;
  connected: Set<string>;
}

/** Retire ou renomme les liens quand une entrée dynamique change. */
function useEdgeHandles(nodeId: string) {
  const { setEdges } = useReactFlow();
  return (from: string, to: string | null) =>
    setEdges((edges) =>
      edges.flatMap((edge) => {
        if (edge.target !== nodeId || edge.targetHandle !== from) return [edge];
        return to ? [{ ...edge, targetHandle: to }] : [];
      }),
    );
}

function NameInput({ value, onCommit }: { value: string; onCommit: (value: string) => void }) {
  const [draft, setDraft] = useState(value);
  useEffect(() => setDraft(value), [value]);
  return (
    <Input
      className={compactInput}
      value={draft}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={() => onCommit(draft.trim())}
      onKeyDown={(event) => event.key === "Enter" && event.currentTarget.blur()}
    />
  );
}

function AttributePorts({ nodeId, config, set, connected }: ParamProps) {
  const names: string[] = config.attributes ?? [];
  const move = useEdgeHandles(nodeId);
  return (
    <div className="-mx-3 flex flex-col gap-1">
      {names.map((name, index) => (
        <div key={`${index}-${name}`} className="relative flex items-center gap-1 px-3">
          <PortHandle id={`attr:${name}`} type="any" side="in" />
          <NameInput
            value={name}
            onCommit={(next) => {
              if (!next || next === name || names.includes(next)) return;
              move(`attr:${name}`, `attr:${next}`);
              set("attributes", names.map((n, i) => (i === index ? next : n)));
            }}
          />
          {connected.has(`attr:${name}`) && <span className="size-1.5 shrink-0 rounded-full bg-primary" />}
          <Button
            variant="ghost"
            size="icon-sm"
            className="nodrag"
            onClick={() => {
              move(`attr:${name}`, null);
              set("attributes", names.filter((_, i) => i !== index));
            }}
          >
            <X />
          </Button>
        </div>
      ))}
      <Button
        variant="ghost"
        size="sm"
        className="nodrag mx-3 justify-start text-muted-foreground"
        onClick={() => {
          let index = names.length + 1;
          while (names.includes(`attribut_${index}`)) index += 1;
          set("attributes", [...names, `attribut_${index}`]);
        }}
      >
        <Plus /> Ajouter un attribut
      </Button>
    </div>
  );
}

function Mapping({ config, set, param }: ParamProps) {
  const rows: { key: string; value: string }[] = config[param.id] ?? [];
  const update = (index: number, patch: Partial<{ key: string; value: string }>) =>
    set(param.id, rows.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  return (
    <div className="flex flex-col gap-1">
      {rows.map((row, index) => (
        <div key={index} className="flex items-center gap-1">
          <Input className={compactInput} placeholder="Si égal à" value={row.key} onChange={(e) => update(index, { key: e.target.value })} />
          <span className="text-muted-foreground">→</span>
          <Input className={compactInput} placeholder="Alors" value={row.value} onChange={(e) => update(index, { value: e.target.value })} />
          <Button variant="ghost" size="icon-sm" className="nodrag" onClick={() => set(param.id, rows.filter((_, i) => i !== index))}>
            <X />
          </Button>
        </div>
      ))}
      <Button variant="ghost" size="sm" className="nodrag justify-start text-muted-foreground" onClick={() => set(param.id, [...rows, { key: "", value: "" }])}>
        <Plus /> Ajouter un cas
      </Button>
    </div>
  );
}

function ServiceData({ nodeId, config, set, connected }: ParamProps) {
  const rows: { key: string; value: string }[] = config.data ?? [];
  const service: string = config.service ?? "";
  const fields = useHass((hass) => {
    const [domain, name] = service.split(".");
    return hass.services[domain]?.[name]?.fields;
  });
  const move = useEdgeHandles(nodeId);
  const listId = `fields-${nodeId}`;
  const update = (index: number, patch: Partial<{ key: string; value: string }>) =>
    set("data", rows.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  return (
    <div className="-mx-3 flex flex-col gap-1">
      <datalist id={listId}>
        {Object.keys(fields ?? {}).map((key) => (
          <option key={key} value={key} />
        ))}
      </datalist>
      {rows.map((row, index) => (
        <div key={index} className="relative flex items-center gap-1 px-3">
          {row.key && <PortHandle id={`data:${row.key}`} type="any" side="in" />}
          <Input
            className={compactInput}
            list={listId}
            placeholder="champ"
            value={row.key}
            onChange={(event) => {
              const key = event.target.value;
              if (row.key) move(`data:${row.key}`, key ? `data:${key}` : null);
              update(index, { key });
            }}
          />
          {connected.has(`data:${row.key}`) ? (
            <span className="w-full text-xs italic text-muted-foreground">branché</span>
          ) : (
            <Input className={compactInput} placeholder="valeur" value={row.value} onChange={(e) => update(index, { value: e.target.value })} />
          )}
          <Button
            variant="ghost"
            size="icon-sm"
            className="nodrag"
            onClick={() => {
              move(`data:${row.key}`, null);
              set("data", rows.filter((_, i) => i !== index));
            }}
          >
            <X />
          </Button>
        </div>
      ))}
      <Button variant="ghost" size="sm" className="nodrag mx-3 justify-start text-muted-foreground" onClick={() => set("data", [...rows, { key: "", value: "" }])}>
        <Plus /> Ajouter une donnée
      </Button>
    </div>
  );
}

function Days({ value, onChange }: { value: number[]; onChange: (value: number[]) => void }) {
  return (
    <div className="nodrag flex gap-1" role="group" aria-label="Jours">
      {["L", "M", "M", "J", "V", "S", "D"].map((label, index) => {
        const day = index + 1;
        const on = value.includes(day);
        return (
          <button
            key={day}
            type="button"
            aria-pressed={on}
            title={["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"][index]}
            onClick={() => onChange(on ? value.filter((d) => d !== day) : [...value, day].sort())}
            className={cn(
              "size-7 rounded-md border text-xs",
              on ? "border-primary bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent",
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

/** Note libre affichée sous le titre ; vide, elle disparaît. */
function NodeNote({ value, onChange }: { value: string; onChange: (value: string | undefined) => void }) {
  return (
    <div className="flex items-start gap-1 border-b bg-amber-500/10 px-3 py-1.5">
      <BareTextarea
        autoFocus={value === ""}
        aria-label="Note"
        rows={1}
        className="nodrag nowheel min-h-5 flex-1 resize-none bg-transparent text-xs outline-none [field-sizing:content] placeholder:text-muted-foreground"
        placeholder="Écrire une note…"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={() => !value.trim() && onChange(undefined)}
      />
      <Button variant="ghost" size="icon-sm" className="nodrag size-5 shrink-0" title="Retirer la note" onClick={() => onChange(undefined)}>
        <X />
      </Button>
    </div>
  );
}

function ParamControl(props: ParamProps) {
  const { param, config, set } = props;
  const value = config[param.id];
  const change = (next: any) => set(param.id, next);
  switch (param.kind) {
    case "entity":
      return (
        <EntityPicker
          value={value ?? ""}
          onChange={(next) => {
            change(next);
            if ("attribute" in config) set("attribute", "");
          }}
        />
      );
    case "entities":
      return <EntitiesPicker value={value ?? []} onChange={change} />;
    case "attribute":
      return <AttributePicker entityId={config.entity_id} value={value ?? ""} onChange={change} />;
    case "service":
      return <ServicePicker value={value ?? ""} onChange={change} />;
    case "unit":
      return <UnitSelect compact value={value} onChange={change} />;
    case "select":
      return <Select className="nodrag h-8 text-xs" value={value} onChange={change} options={param.options ?? []} />;
    case "number":
      return <NumberInput className={compactInput} value={value} onChange={change} />;
    case "time":
      return <Input type="time" className={compactInput} value={value ?? ""} onChange={(event) => change(event.target.value)} />;
    case "time_seconds":
      return <Input type="time" step={1} className={compactInput} value={value ?? ""} onChange={(event) => change(event.target.value)} />;
    case "days":
      return <Days value={value ?? []} onChange={change} />;
    case "boolean":
      return (
        <div className="nodrag flex">
          <Switch checked={!!value} onCheckedChange={change} />
        </div>
      );
    case "textarea":
      return (
        <Textarea
          className="nodrag nowheel min-h-20 resize font-mono text-xs"
          spellCheck={false}
          value={value ?? ""}
          onChange={(event) => change(event.target.value)}
        />
      );
    case "mapping":
      return <Mapping {...props} />;
    case "ports":
      return <AttributePorts {...props} />;
    case "service_data":
      return <ServiceData {...props} />;
    default:
      return <Input className={compactInput} value={value ?? ""} onChange={(event) => change(event.target.value)} />;
  }
}

const letter = (index: number) => (index < 26 ? String.fromCharCode(65 + index) : `${index + 1}`);

function FlowNodeComponent({ id, data, selected }: NodeProps<HNode>) {
  const { defs, preview, duplicate, unit, shared, setShared, run, open } = useContext(EditorContext);
  const { updateNodeData, deleteElements } = useReactFlow();
  const updateInternals = useUpdateNodeInternals();
  const connectedKey = useStore((state) =>
    state.edges
      .filter((edge) => edge.target === id)
      .map((edge) => edge.targetHandle)
      .sort()
      .join("\n"),
  );
  const connected = new Set(connectedKey ? connectedKey.split("\n") : []);
  // D'où vient chaque fil, pour afficher la valeur qu'il porte.
  const wiresKey = useStore((state) =>
    state.edges
      .filter((edge) => edge.target === id)
      .map((edge) => `${edge.targetHandle}|${edge.source}|${edge.sourceHandle}`)
      .sort()
      .join("\n"),
  );
  const liveOf = (handle: string): { value: unknown } | undefined => {
    const line = wiresKey.split("\n").find((l) => l.startsWith(`${handle}|`));
    if (!line || !preview) return undefined;
    const [, source, sourceHandle] = line.split("|");
    return preview.outputs[source] ? { value: preview.outputs[source][sourceHandle] } : undefined;
  };
  const def = defs[data.type];
  const config = def ? { ...defaultConfig(def), ...data.config } : data.config;

  // Entrées libres : toutes celles qui sont utilisées (lien ou valeur) plus une vide.
  const typed = Object.keys(config).filter((key) => config[key] !== undefined && config[key] !== "");
  const used = [...connected, ...typed].map((h) => /^in(\d+)$/.exec(h)?.[1]).filter(Boolean).map(Number);
  const variadicCount = def?.variadic ? Math.max(2, (used.length ? Math.max(...used) + 1 : 0) + 1) : 0;

  // Un sous-bloc prend ses prises dans le graphe qu'il contient.
  const block = data.type === "subflow" ? portsOf(config.graph) : null;
  const asPort = (p: { id: string; label: string }): Port => ({ id: p.id, label: p.label, type: "any", kind: "value", default: null, optional: false });
  const collapsed = !!config.collapsed && !!def && def.params.length > 0;
  const handlesKey = `${collapsed}|${JSON.stringify(block)}|${variadicCount}|${JSON.stringify(config.attributes)}|${JSON.stringify(config.data?.map?.((r: any) => r.key))}`;
  const measured = useRef(handlesKey);
  useEffect(() => {
    if (measured.current === handlesKey) return;
    measured.current = handlesKey;
    updateInternals(id);
  }, [handlesKey]);

  if (!def) {
    return <div className="rounded-lg border border-destructive bg-card p-3 text-sm">Nœud inconnu : {data.type}</div>;
  }

  const set = (key: string, value: any) =>
    updateNodeData(id, (node) => ({ config: { ...(node.data as HNode["data"]).config, [key]: value } }));
  const color = CATEGORY_COLORS[def.category];
  const error = preview?.errors[id] ?? preview?.runtime_errors?.[id];
  const outputs = preview?.outputs[id];
  const execInputs = def.inputs.filter((i) => i.kind === "exec");
  const valueInputs = block ? block.inputs.map(asPort) : def.inputs.filter((i) => i.kind === "value");
  const outputPorts = block ? block.outputs.map(asPort) : def.outputs;
  const result = data.type === "output" && preview?.result?.has_value ? preview.result : null;

  return (
    <div
      className={cn(
        "w-64 rounded-lg border bg-card text-card-foreground shadow-md transition-shadow",
        selected && "border-ring ring-2 ring-ring/40",
        error && "border-destructive",
        data.type === "output" && "w-72",
      )}
      onDoubleClick={block ? () => open?.(id) : undefined}
    >
      <div className="group relative flex items-center gap-2 rounded-t-lg border-b px-3 py-2" style={{ background: `${color}14` }}>
        <NodeIcon type={def.type} category={def.category} />
        <Tooltip label={def.description}>
          <span className="min-w-0 flex-1 text-sm font-semibold leading-tight [overflow-wrap:anywhere]">{block ? config.name || def.label : def.label}</span>
        </Tooltip>
        {error && (
          <Tooltip label={error}>
            <span className="text-destructive">
              <AlertTriangle className="size-4" />
            </span>
          </Tooltip>
        )}
        {run && def.type.startsWith("when_") && (
          <Button
            variant="ghost"
            size="icon-sm"
            className="nodrag size-6"
            disabled={!run.available}
            title={run.available ? "Lancer les actions de ce déclencheur maintenant" : "Enregistrez d'abord l'automatisation"}
            onClick={() => run.trigger(id)}
          >
            <Play />
          </Button>
        )}
        {/* Barre flottante au-dessus du nœud : elle ne prend aucune place au titre. */}
        <span
          className={cn(
            "pointer-events-none absolute bottom-full right-0 pb-1 opacity-0 transition-opacity group-hover:pointer-events-auto group-hover:opacity-100",
            selected && "pointer-events-auto opacity-100",
          )}
        >
          <span className="flex rounded-md bg-card shadow-md ring-1 ring-border">
          {def.params.length > 0 && !block && (
            <Button
              variant="ghost"
              size="icon-sm"
              className="nodrag size-6"
              title={collapsed ? "Afficher les réglages" : "Replier les réglages"}
              onClick={() => set("collapsed", collapsed ? undefined : true)}
            >
              {collapsed ? <ChevronDown /> : <ChevronUp />}
            </Button>
          )}
          {data.config.note === undefined && (
            <Button variant="ghost" size="icon-sm" className="nodrag size-6" title="Ajouter une note" onClick={() => set("note", "")}>
              <StickyNote />
            </Button>
          )}
          {data.type !== "output" && (
            <Button variant="ghost" size="icon-sm" className="nodrag size-6" title="Dupliquer" onClick={() => duplicate(id)}>
              <Copy />
            </Button>
          )}
          <Button variant="ghost" size="icon-sm" className="nodrag size-6" title="Supprimer" onClick={() => deleteElements({ nodes: [{ id }] })}>
            <X />
          </Button>
          </span>
        </span>
      </div>

      {typeof data.config.note === "string" && (
        <NodeNote value={data.config.note} onChange={(note) => set("note", note)} />
      )}
      <div className="flex flex-col gap-1 py-2">
        {execInputs.map((input) => (
          <InputRow key={input.id} port={input} connected label={input.label || "Exécuter"} value={null} />
        ))}
        {valueInputs.map((input) => (
          <InputRow
            key={input.id}
            port={input}
            connected={connected.has(input.id)}
            label={input.label}
            live={liveOf(input.id)}
            value={config[input.id]}
            onChange={(value) => set(input.id, value)}
          />
        ))}
        {Array.from({ length: variadicCount }, (_, index) => (
          <InputRow
            key={`in${index}`}
            port={{ id: `in${index}`, type: def.variadic!, default: null, optional: !connected.has(`in${index}`) }}
            connected={connected.has(`in${index}`)}
            label={letter(index)}
            live={liveOf(`in${index}`)}
            literal
            value={config[`in${index}`]}
            onChange={(value) => set(`in${index}`, value)}
          />
        ))}
        {collapsed && (
          <button
            type="button"
            className="nodrag mx-3 rounded-md bg-muted px-2 py-1 text-left text-[11px] text-muted-foreground hover:bg-accent"
            onClick={() => set("collapsed", undefined)}
          >
            Réglages masqués · afficher
          </button>
        )}
        {def.params.length > 0 && !collapsed && (
          <div className="flex flex-col gap-2 px-3 py-1">
            {def.params.map((param, index) => {
              const group = param.shared;
              const common = group ? shared[group] : undefined;
              return (
                <div key={param.id} className="flex flex-col gap-1">
                  {group && def.params.findIndex((p) => p.shared === group) === index && (
                    <span className="rounded-sm bg-muted px-2 py-1 text-[11px] text-muted-foreground">
                      Réglages communs à toutes les cartes « {def.label} », enregistrés immédiatement.
                    </span>
                  )}
                  <span className="text-[11px] font-medium text-muted-foreground">{param.label}</span>
                  <ParamControl
                    nodeId={id}
                    param={param}
                    config={common && param.id in common ? { ...config, [param.id]: common[param.id] } : config}
                    set={group ? (key, value) => setShared(group, key, value) : set}
                    connected={connected}
                  />
                  {param.help && <span className="text-[11px] text-muted-foreground">{param.help}</span>}
                </div>
              );
            })}
          </div>
        )}
        {block && (
          <div className="px-3 pb-1">
            <Button variant="outline" size="sm" className="nodrag w-full" onClick={() => open?.(id)}>
              Ouvrir le sous-bloc
            </Button>
          </div>
        )}
        {outputPorts.length > 0 && data.type !== "output" && (
          <div className={cn("flex flex-col gap-1", (def.params.length > 0 || valueInputs.length > 0 || variadicCount > 0) && "mt-1 border-t pt-2")}>
            {outputPorts.map((output) => (
              <OutputRow key={output.id} port={output} value={outputs?.[output.id]} hasPreview={!!outputs} />
            ))}
          </div>
        )}
        {result && (
          <div className="mx-3 mt-1 rounded-md bg-muted px-3 py-2">
            <div className="text-[11px] text-muted-foreground">Résultat</div>
            <div className="truncate font-mono text-lg font-semibold" title={formatValue(result.value)}>
              {result.available === false ? "indisponible" : withUnit(result.value, unit)}
            </div>
            {/* La valeur brute reste visible quand la durée est décomposée. */}
            {isDuration(unit) && result.available !== false && typeof result.value === "number" && (
              <div className="font-mono text-[11px] text-muted-foreground">
                {formatValue(result.value)} {unit}
              </div>
            )}
          </div>
        )}
        {error && <div className="px-3 text-xs text-destructive">{error}</div>}
      </div>
    </div>
  );
}

export const FlowNode = memo(FlowNodeComponent);
