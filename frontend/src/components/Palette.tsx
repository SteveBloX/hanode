import { Search } from "lucide-react";
import { useState } from "react";
import { CATEGORY_COLORS, cn } from "../lib";
import type { Info, NodeDef } from "../types";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, Dialog, Input, Tooltip } from "../ui";

export const DRAG_TYPE = "application/hanode-node";

const Dot = ({ category }: { category: string }) => (
  <span className="size-2 shrink-0 rounded-full" style={{ background: CATEGORY_COLORS[category] }} />
);

const matches = (def: NodeDef, query: string) =>
  `${def.label} ${def.description} ${def.type}`.toLowerCase().includes(query.toLowerCase());

/** Liste latérale : cliquer ou glisser un nœud sur le canevas. */
export function Palette({
  info,
  nodes,
  onAdd,
  className,
}: {
  info: Info;
  nodes: NodeDef[];
  onAdd: (type: string) => void;
  className?: string;
}) {
  const [query, setQuery] = useState("");
  return (
    <aside className={cn("flex w-52 shrink-0 flex-col border-r bg-background", className)}>
      <div className="relative border-b p-2">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input className="h-8 pl-8 text-xs" placeholder="Chercher un nœud…" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        {info.catalog.categories.map((category) => {
          const items = nodes.filter((def) => def.category === category.id && matches(def, query));
          if (!items.length) return null;
          return (
            <div key={category.id} className="mb-3">
              <div className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {category.label}
              </div>
              {items.map((def) => (
                <Tooltip key={def.type} label={def.description}>
                  <button
                    type="button"
                    draggable
                    onDragStart={(event) => {
                      event.dataTransfer.setData(DRAG_TYPE, def.type);
                      event.dataTransfer.effectAllowed = "copy";
                    }}
                    onClick={() => onAdd(def.type)}
                    className="flex w-full cursor-grab items-center gap-2 rounded-md px-2 py-1.5 text-left text-[13px] hover:bg-accent"
                  >
                    <Dot category={def.category} />
                    <span className="truncate">{def.label}</span>
                  </button>
                </Tooltip>
              ))}
            </div>
          );
        })}
      </div>
    </aside>
  );
}

/** Recherche rapide (touche Tab, ou lien lâché dans le vide). */
export function NodeSearch({
  open,
  onClose,
  info,
  nodes,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  info: Info;
  nodes: NodeDef[];
  onAdd: (type: string) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()} title="Ajouter un nœud">
      <Command
        className="-mx-2 rounded-md border"
        filter={(value, search, keywords) =>
          `${value} ${keywords?.join(" ")}`.toLowerCase().includes(search.toLowerCase()) ? 1 : 0
        }
      >
        <CommandInput autoFocus placeholder="Addition, intégrale, comparer…" />
        <CommandList className="max-h-[50vh]">
          <CommandEmpty>Aucun nœud</CommandEmpty>
          {info.catalog.categories.map((category) => {
            const items = nodes.filter((def) => def.category === category.id);
            if (!items.length) return null;
            return (
              <CommandGroup key={category.id} heading={category.label}>
                {items.map((def) => (
                  <CommandItem
                    key={def.type}
                    value={def.type}
                    keywords={[def.label, def.description, category.label]}
                    onSelect={() => onAdd(def.type)}
                  >
                    <Dot category={def.category} />
                    <span className="shrink-0">{def.label}</span>
                    <span className="truncate text-xs text-muted-foreground">{def.description}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            );
          })}
        </CommandList>
      </Command>
    </Dialog>
  );
}
