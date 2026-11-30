import { Search } from "lucide-react";
import { type PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from "react";
import { cn } from "../lib";
import type { Info, NodeDef } from "../types";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, Dialog, Input, Tooltip } from "../ui";
import { NodeIcon } from "./NodeIcon";

const DRAG_THRESHOLD = 5;

/** Glisser maison : le glisser natif échoue au tactile et sur certains navigateurs. */
function useDrag(onDrop: (type: string, x: number, y: number) => void) {
  const [ghost, setGhost] = useState<{ def: NodeDef; x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const cleanup = useRef<() => void>();
  useEffect(() => () => cleanup.current?.(), []);

  const start = (def: NodeDef, down: ReactPointerEvent) => {
    if (down.button !== 0) return;
    cleanup.current?.();
    dragged.current = false;
    // Évite la sélection de texte pendant le glisser à la souris.
    if (down.pointerType === "mouse") down.preventDefault();
    const move = (event: PointerEvent) => {
      if (!dragged.current && Math.hypot(event.clientX - down.clientX, event.clientY - down.clientY) < DRAG_THRESHOLD) return;
      dragged.current = true;
      setGhost({ def, x: event.clientX, y: event.clientY });
    };
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", stop);
      setGhost(null);
    };
    const up = (event: PointerEvent) => {
      stop();
      if (dragged.current) onDrop(def.type, event.clientX, event.clientY);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", stop);
    cleanup.current = stop;
  };

  /** Le clic qui suit un glisser ne doit pas ajouter un second nœud. */
  const wasDragged = (clicks: number) => clicks > 0 && dragged.current;

  return { ghost, start, wasDragged };
}

const matches = (def: NodeDef, query: string) =>
  `${def.label} ${def.description} ${def.type}`.toLowerCase().includes(query.toLowerCase());

/** Liste latérale : cliquer ou glisser un nœud sur le canevas. */
export function Palette({
  info,
  nodes,
  onAdd,
  onDrop,
  className,
}: {
  info: Info;
  nodes: NodeDef[];
  onAdd: (type: string) => void;
  onDrop: (type: string, x: number, y: number) => void;
  className?: string;
}) {
  const [query, setQuery] = useState("");
  const drag = useDrag(onDrop);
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
                    onPointerDown={(event) => drag.start(def, event)}
                    onClick={(event) => !drag.wasDragged(event.detail) && onAdd(def.type)}
                    className="flex w-full cursor-grab touch-pan-y select-none items-center gap-2 rounded-md px-2 py-1 text-left text-[13px] hover:bg-accent"
                  >
                    <NodeIcon type={def.type} category={def.category} />
                    <span className="truncate">{def.label}</span>
                  </button>
                </Tooltip>
              ))}
            </div>
          );
        })}
      </div>
      {drag.ghost && (
        <div
          className="pointer-events-none fixed z-50 flex items-center gap-2 rounded-md border bg-popover px-2 py-1.5 text-[13px] shadow-lg"
          style={{ left: drag.ghost.x + 8, top: drag.ghost.y + 8 }}
        >
          <NodeIcon type={drag.ghost.def.type} category={drag.ghost.def.category} />
          {drag.ghost.def.label}
        </div>
      )}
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
                    <NodeIcon type={def.type} category={def.category} />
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
