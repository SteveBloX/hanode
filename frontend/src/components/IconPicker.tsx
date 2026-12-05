/* Choix d'une icône Material Design, avec aperçu, à partir des icônes servies par Home Assistant. */
import { ChevronsUpDown, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { cn } from "../lib";
import { Button, Input, Popover, PopoverContent, PopoverTrigger } from "../ui";

interface IconEntry {
  name: string;
  keywords?: string[];
}
interface Metadata {
  parts: { start?: string; file: string }[];
}

let list: Promise<IconEntry[]> | null = null;
let metadata: Promise<Metadata> | null = null;
const chunks = new Map<string, Promise<Record<string, string>>>();

const loadList = (): Promise<IconEntry[]> => (list ??= fetch("/static/mdi/iconList.json").then((r) => r.json()));
const loadMetadata = (): Promise<Metadata> => (metadata ??= fetch("/static/mdi/iconMetadata.json").then((r) => r.json()));

/** Tracé SVG d'une icône « mdi:… » : les icônes sont rangées par tranches alphabétiques. */
async function pathOf(icon: string): Promise<string | undefined> {
  if (!icon.startsWith("mdi:")) return undefined;
  const name = icon.slice(4);
  const { parts } = await loadMetadata();
  const next = parts.findIndex((part) => part.start && name < part.start);
  const part = next === -1 ? parts[parts.length - 1] : parts[Math.max(0, next - 1)];
  if (!chunks.has(part.file)) chunks.set(part.file, fetch(`/static/mdi/${part.file}.json`).then((r) => r.json()));
  return (await chunks.get(part.file)!)[name];
}

export function MdiIcon({ icon, className }: { icon: string | null | undefined; className?: string }) {
  const [path, setPath] = useState<string>();
  useEffect(() => {
    let live = true;
    setPath(undefined);
    if (icon) pathOf(icon).then((p) => live && setPath(p)).catch(() => {});
    return () => {
      live = false;
    };
  }, [icon]);
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5 shrink-0", className)} aria-hidden>
      {path && <path d={path} fill="currentColor" />}
    </svg>
  );
}

const MAX = 120;

export function IconPicker({ value, onChange }: { value: string | null | undefined; onChange: (value: string | null) => void }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [icons, setIcons] = useState<IconEntry[]>([]);
  useEffect(() => {
    if (open && !icons.length) loadList().then(setIcons).catch(() => {});
  }, [open]);

  const found = useMemo(() => {
    const words = query.toLowerCase().replace(/^mdi:/, "").split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return icons.filter((icon) => {
      const text = `${icon.name} ${(icon.keywords ?? []).join(" ")}`.toLowerCase();
      return words.every((word) => text.includes(word));
    });
  }, [icons, query]);

  const pick = (icon: string | null) => {
    onChange(icon);
    setOpen(false);
  };

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        setQuery("");
      }}
    >
      <PopoverTrigger asChild>
        <Button variant="outline" className="h-9 w-full justify-start gap-2 px-2 font-normal">
          {value ? <MdiIcon icon={value} /> : null}
          <span className={cn("min-w-0 flex-1 truncate text-left", !value && "text-muted-foreground")}>{value || "Icône par défaut"}</span>
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="flex w-96 max-w-[calc(100vw-16px)] flex-col gap-2 p-2">
        <div className="flex gap-1">
          <Input autoFocus className="h-8 text-sm" placeholder="Chercher : batterie, soleil, prise…" value={query} onChange={(e) => setQuery(e.target.value)} />
          {value && (
            <Button variant="ghost" size="icon-sm" className="size-8" title="Revenir à l'icône par défaut" onClick={() => pick(null)}>
              <X />
            </Button>
          )}
        </div>
        {/* Recherche en anglais : c'est la langue des noms d'icônes. */}
        {!query && <p className="px-1 text-xs text-muted-foreground">Les noms d'icônes sont en anglais : battery, solar, power, flash…</p>}
        {query && !found.length && <p className="px-1 text-xs text-muted-foreground">Aucune icône</p>}
        <div className="nowheel grid max-h-72 grid-cols-8 gap-1 overflow-y-auto">
          {found.slice(0, MAX).map((icon) => (
            <button
              key={icon.name}
              type="button"
              title={icon.name}
              onClick={() => pick(`mdi:${icon.name}`)}
              className={cn(
                "flex aspect-square items-center justify-center rounded-md hover:bg-accent",
                value === `mdi:${icon.name}` && "bg-accent ring-1 ring-ring",
              )}
            >
              <MdiIcon icon={`mdi:${icon.name}`} />
            </button>
          ))}
        </div>
        {found.length > MAX && <p className="px-1 text-xs text-muted-foreground">{found.length - MAX} autres : précisez la recherche</p>}
      </PopoverContent>
    </Popover>
  );
}