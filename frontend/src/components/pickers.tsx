/* Sélecteurs avec autocomplétion : entités, attributs, actions. */
import {
  Activity,
  Bell,
  Check,
  ChevronsUpDown,
  CircleDot,
  Fan,
  Hash,
  Lightbulb,
  List,
  Lock,
  type LucideIcon,
  Play,
  Thermometer,
  ToggleRight,
  Type,
  User,
  X,
} from "lucide-react";
import { createContext, type ReactNode, useContext, useMemo, useState } from "react";
import { cn, shortState as roundState, useHass } from "../lib";
import type { HassEntity, PastState } from "../types";
import {
  Button,
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
} from "../ui";

const DOMAIN_ICONS: Record<string, LucideIcon> = {
  light: Lightbulb,
  switch: ToggleRight,
  input_boolean: ToggleRight,
  binary_sensor: CircleDot,
  sensor: Activity,
  number: Hash,
  input_number: Hash,
  climate: Thermometer,
  fan: Fan,
  lock: Lock,
  person: User,
  device_tracker: User,
  select: List,
  input_select: List,
  text: Type,
  input_text: Type,
  notify: Bell,
};

const MAX_RESULTS = 80;

const normalize = (text: string) => text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");

/** Tous les mots saisis doivent apparaître, dans n'importe quel ordre. */
function search<T>(items: T[], query: string, text: (item: T) => string): T[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return items;
  return items.filter((item) => {
    const haystack = normalize(text(item));
    return words.every((word) => haystack.includes(word));
  });
}

const friendly = (entity: HassEntity) => String(entity.attributes.friendly_name ?? entity.entity_id);

const shortState = (entity: HassEntity) =>
  `${entity.state}${entity.attributes.unit_of_measurement ? ` ${entity.attributes.unit_of_measurement}` : ""}`;

/** Renseigné quand l'éditeur affiche un instant passé. */
export const PastStates = createContext<Record<string, PastState> | null>(null);

/** Texte de l'état d'une entité, à l'instant affiché. */
function useStateText() {
  const past = useContext(PastStates);
  return (entityId: string, live: HassEntity | undefined) => {
    if (!past) return live ? shortState(live) : "?";
    const old = past[entityId];
    return old ? roundState(old.state, old.unit ?? undefined) : "sans historique";
  };
}

function Picker({
  trigger,
  placeholder,
  items,
  onPick,
  isSelected,
  render,
  text,
  keepOpen,
  allowCustom,
}: {
  trigger: ReactNode;
  placeholder: string;
  items: () => string[];
  onPick: (value: string) => void;
  isSelected: (value: string) => boolean;
  render: (value: string) => ReactNode;
  text: (value: string) => string;
  keepOpen?: boolean;
  allowCustom?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const all = useMemo(() => (open ? items() : []), [open]);
  const found = useMemo(() => search(all, query, text), [all, query]);
  const custom = allowCustom && query.trim() && !all.includes(query.trim()) ? query.trim() : null;

  const pick = (value: string) => {
    onPick(value);
    if (!keepOpen) setOpen(false);
  };

  return (
    <Popover
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
        setQuery("");
      }}
    >
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent className="w-96 max-w-[calc(100vw-16px)]">
        <Command shouldFilter={false}>
          <CommandInput value={query} onValueChange={setQuery} placeholder={placeholder} />
          <CommandList className="nowheel">
            <CommandEmpty>Aucun résultat</CommandEmpty>
            {custom && (
              <CommandItem value={`custom:${custom}`} onSelect={() => pick(custom)}>
                Utiliser « {custom} »
              </CommandItem>
            )}
            {found.slice(0, MAX_RESULTS).map((value) => (
              <CommandItem key={value} value={value} onSelect={() => pick(value)}>
                {render(value)}
                <Check className={cn("ml-auto", isSelected(value) ? "opacity-100" : "opacity-0")} />
              </CommandItem>
            ))}
            {found.length > MAX_RESULTS && (
              <div className="px-2 py-1.5 text-xs text-muted-foreground">
                {found.length - MAX_RESULTS} autres résultats : précisez la recherche
              </div>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

function EntityRow({ entityId }: { entityId: string }) {
  const entity = useHass((hass) => hass.states[entityId]);
  const Icon = DOMAIN_ICONS[entityId.split(".")[0]] ?? Activity;
  return (
    <>
      <Icon className="text-muted-foreground" />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate">{entity ? friendly(entity) : entityId}</span>
        <span className="truncate text-xs text-muted-foreground">{entityId}</span>
      </span>
      {entity && <span className="max-w-24 truncate text-xs text-muted-foreground">{shortState(entity)}</span>}
    </>
  );
}

function useEntityList() {
  const states = useHass((hass) => hass);
  return {
    items: () => Object.keys(states.states).sort(),
    text: (id: string) => `${id} ${states.states[id] ? friendly(states.states[id]) : ""}`,
  };
}

const triggerClass = "nodrag h-auto min-h-9 w-full justify-between px-2 py-1 font-normal";

export function EntityPicker({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const entity = useHass((hass) => hass.states[value]);
  const list = useEntityList();
  const stateText = useStateText();
  return (
    <Picker
      {...list}
      placeholder="Rechercher une entité…"
      onPick={onChange}
      isSelected={(id) => id === value}
      render={(id) => <EntityRow entityId={id} />}
      trigger={
        <Button variant="outline" className={triggerClass}>
          {value ? (
            <span className="flex min-w-0 flex-col items-start">
              <span className="max-w-full truncate">{entity ? friendly(entity) : value}</span>
              <span className={cn("max-w-full truncate text-xs", entity ? "text-muted-foreground" : "text-destructive")}>
                {entity ? `${value} · ${stateText(value, entity)}` : "entité introuvable"}
              </span>
            </span>
          ) : (
            <span className="text-muted-foreground">Choisir une entité…</span>
          )}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      }
    />
  );
}

export function EntitiesPicker({ value, onChange }: { value: string[]; onChange: (value: string[]) => void }) {
  const list = useEntityList();
  const states = useHass((hass) => hass.states);
  const stateText = useStateText();
  const toggle = (id: string) => onChange(value.includes(id) ? value.filter((v) => v !== id) : [...value, id]);
  return (
    <div className="flex flex-col gap-1">
      {value.map((id) => (
        <div key={id} className="flex items-center gap-1 rounded-md border bg-secondary/50 py-1 pl-2 pr-1">
          <span className="min-w-0 flex-1 truncate text-xs" title={id}>
            {states[id] ? friendly(states[id]) : id}
          </span>
          <span className="max-w-20 truncate text-xs text-muted-foreground">{stateText(id, states[id])}</span>
          <Button variant="ghost" size="icon-sm" className="nodrag size-5" onClick={() => toggle(id)}>
            <X />
          </Button>
        </div>
      ))}
      <Picker
        {...list}
        keepOpen
        placeholder="Ajouter des entités…"
        onPick={toggle}
        isSelected={(id) => value.includes(id)}
        render={(id) => <EntityRow entityId={id} />}
        trigger={
          <Button variant="outline" className={triggerClass}>
            <span className="text-muted-foreground">Ajouter des entités…</span>
            <ChevronsUpDown className="opacity-50" />
          </Button>
        }
      />
    </div>
  );
}

export function AttributePicker({
  entityId,
  value,
  onChange,
}: {
  entityId: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const entity = useHass((hass) => hass.states[entityId]);
  const names = Object.keys(entity?.attributes ?? {});
  if (value && !names.includes(value)) names.unshift(value);
  return (
    <Select
      className="nodrag"
      value={value}
      onChange={onChange}
      options={[{ value: "", label: "État de l'entité" }, ...names.map((name) => ({ value: name, label: name }))]}
    />
  );
}

export function ServicePicker({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const services = useHass((hass) => hass.services);
  const label = (id: string) => {
    const [domain, service] = id.split(".");
    return services[domain]?.[service]?.name ?? "";
  };
  return (
    <Picker
      allowCustom
      placeholder="Rechercher une action…"
      items={() =>
        Object.entries(services)
          .flatMap(([domain, entries]) => Object.keys(entries).map((service) => `${domain}.${service}`))
          .sort()
      }
      text={(id) => `${id} ${label(id)}`}
      onPick={onChange}
      isSelected={(id) => id === value}
      render={(id) => (
        <span className="flex min-w-0 flex-1 items-center gap-2">
          <Play className="text-muted-foreground" />
          <span className="flex min-w-0 flex-col">
            <span className="truncate">{label(id) || id}</span>
            <span className="truncate text-xs text-muted-foreground">{id}</span>
          </span>
        </span>
      )}
      trigger={
        <Button variant="outline" className={triggerClass}>
          <span className={cn("truncate", !value && "text-muted-foreground")}>{value || "Choisir une action…"}</span>
          <ChevronsUpDown className="opacity-50" />
        </Button>
      }
    />
  );
}
