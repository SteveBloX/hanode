import { Menu, Plus, Search, Workflow } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Editor, snapshot } from "./components/Editor";
import { callWS, cn, errorText, PLATFORMS, shortState, uid, useHass } from "./lib";
import type { Flow, Graph, Info, Platform, Shared } from "./types";
import { Badge, Button, Dialog, Field, Input, TooltipProvider } from "./ui";

const node = (id: string, type: string, x: number, y: number) => ({ id, type, position: { x, y }, config: {} });

const edge = (source: string, sourceHandle: string, target: string, targetHandle: string) => ({
  id: uid(),
  source,
  sourceHandle,
  target,
  targetHandle,
});

/** Graphe de départ selon le type d'entité. */
function starter(platform: Platform): Graph {
  const output = node("output", "output", 420, 80);
  /** Un déclencheur déjà relié à son action. */
  const withAction = (type: string, y: number): Graph => {
    const trigger = node(uid(), type, 40, y);
    const action = node(uid(), "call_service", 420, y);
    return { nodes: [trigger, action], edges: [edge(trigger.id, "exec", action.id, "exec")] };
  };
  const join = (...graphs: Graph[]): Graph => ({
    nodes: graphs.flatMap((g) => g.nodes),
    edges: graphs.flatMap((g) => g.edges),
  });
  const state: Graph = { nodes: [output], edges: [] };
  switch (platform) {
    case "button":
      return withAction("trigger_press", 80);
    case "switch":
      return join(state, withAction("trigger_on", 320), withAction("trigger_off", 720));
    case "number":
    case "select":
    case "text":
      return join(state, withAction("trigger_set", 320));
    default: {
      const entity = node(uid(), "entity", 40, 80);
      return { nodes: [entity, output], edges: [edge(entity.id, "value", "output", "value")] };
    }
  }
}

interface Draft {
  key: string;
  flow: Flow;
  /** Version enregistrée, pour détecter les modifications. */
  saved: string | null;
}

const fromServer = (flow: Flow): Draft => ({ key: flow.id!, flow, saved: snapshot(flow) });

const isDirty = (draft: Draft) => draft.saved !== snapshot(draft.flow);

function CreateDialog({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (name: string, platform: Platform) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()} title="Nouvelle entité" description="Chaque entité possède son propre graphe.">
      <CreateForm onCreate={onCreate} />
    </Dialog>
  );
}

/** Monté à chaque ouverture : le formulaire repart toujours vide. */
function CreateForm({ onCreate }: { onCreate: (name: string, platform: Platform) => void }) {
  const [name, setName] = useState("");
  const [platform, setPlatform] = useState<Platform>("sensor");
  return (
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (name.trim()) onCreate(name.trim(), platform);
        }}
      >
        <Field label="Nom">
          <Input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="Puissance totale" />
        </Field>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {(Object.keys(PLATFORMS) as Platform[]).map((key) => {
            const { label, description, icon: Icon } = PLATFORMS[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => setPlatform(key)}
                className={cn(
                  "flex items-start gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-accent",
                  platform === key && "border-primary ring-1 ring-primary",
                )}
              >
                <Icon className="mt-0.5 size-4 shrink-0" />
                <span className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium">{label}</span>
                  <span className="text-xs text-muted-foreground">{description}</span>
                </span>
              </button>
            );
          })}
        </div>
        <Button type="submit" disabled={!name.trim()}>
          Continuer
        </Button>
      </form>
  );
}

function FlowList({
  drafts,
  selected,
  onSelect,
  onCreate,
  className,
  narrow,
  onMenu,
}: {
  drafts: Draft[];
  selected: string | null;
  onSelect: (key: string) => void;
  onCreate: () => void;
  className?: string;
  narrow: boolean;
  onMenu: () => void;
}) {
  const [query, setQuery] = useState("");
  const states = useHass((hass) => hass.states);
  const filtered = drafts
    .filter((d) => `${d.flow.name} ${d.flow.entity_id ?? ""}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => a.flow.name.localeCompare(b.flow.name));
  return (
    <nav className={cn("flex w-64 shrink-0 flex-col border-r bg-card", className)}>
      <div className="flex h-14 shrink-0 items-center gap-2 border-b px-3">
        {narrow && (
          <Button variant="ghost" size="icon" onClick={onMenu} title="Menu Home Assistant">
            <Menu />
          </Button>
        )}
        <Workflow className="size-5" />
        <span className="font-semibold">HANode</span>
        <Button size="sm" className="ml-auto" onClick={onCreate}>
          <Plus /> Entité
        </Button>
      </div>
      <div className="relative p-2">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input className="h-8 pl-8 text-xs" placeholder="Filtrer…" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <div className="flex-1 overflow-y-auto px-2 pb-2">
        {(Object.keys(PLATFORMS) as Platform[]).map((platform) => {
          const items = filtered.filter((d) => d.flow.platform === platform);
          if (!items.length) return null;
          const { label, icon: Icon } = PLATFORMS[platform];
          return (
            <div key={platform} className="mb-3">
              <div className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</div>
              {items.map((draft) => {
                const state = draft.flow.entity_id ? states[draft.flow.entity_id] : undefined;
                return (
                  <button
                    key={draft.key}
                    type="button"
                    onClick={() => onSelect(draft.key)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent",
                      draft.key === selected && "bg-accent font-medium",
                    )}
                  >
                    <Icon className="size-4 shrink-0 text-muted-foreground" />
                    <span className="min-w-0 flex-1 truncate">{draft.flow.name}</span>
                    {!draft.flow.id ? (
                      <Badge>brouillon</Badge>
                    ) : isDirty(draft) ? (
                      <span className="size-2 shrink-0 rounded-full bg-amber-500" title="Modifications non enregistrées" />
                    ) : (
                      platform !== "button" && (
                        <span className="max-w-28 truncate text-xs text-muted-foreground">
                          {state ? shortState(state.state, state.attributes.unit_of_measurement) : ""}
                        </span>
                      )
                    )}
                  </button>
                );
              })}
            </div>
          );
        })}
        {!drafts.length && <p className="px-2 py-4 text-center text-xs text-muted-foreground">Aucune entité pour l'instant.</p>}
      </div>
    </nav>
  );
}

export function App({ narrow, onMenu }: { narrow: boolean; onMenu: () => void }) {
  const [info, setInfo] = useState<Info | null>(null);
  const [shared, setSharedValues] = useState<Shared>({});
  const [sharedVersion, setSharedVersion] = useState(0);
  /** Réglages communs en attente d'envoi, par groupe. */
  const pending = useRef<Record<string, { values: Record<string, unknown>; timer?: ReturnType<typeof setTimeout> }>>({});
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [listOpen, setListOpen] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [toast, setToast] = useState<{ text: string; error?: boolean } | null>(null);
  // Change quand l'éditeur doit repartir du brouillon (import).
  const [revision, setRevision] = useState(0);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>();
  const dark = useHass((hass) => !!hass.themes?.darkMode);

  const notify = (text: string, error = false) => {
    setToast({ text, error });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), error ? 7000 : 3000);
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    (async () => {
      try {
        const [info, flows] = await Promise.all([
          callWS<Info>({ type: "hanode/info" }),
          callWS<Flow[]>({ type: "hanode/flows/list" }),
        ]);
        setInfo(info);
        setSharedValues(info.shared);
        setDrafts(flows.map(fromServer));
        setSelected(flows[0]?.id ?? null);
      } catch (error) {
        setLoadError(errorText(error));
      }
    })();
  }, []);

  // Avertit avant de quitter avec des modifications non enregistrées.
  const anyDirty = drafts.some(isDirty);
  useEffect(() => {
    if (!anyDirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [anyDirty]);

  const setShared = (group: string, key: string, value: unknown) => {
    setSharedValues((all) => ({ ...all, [group]: { ...all[group], [key]: value } }));
    const wait = (pending.current[group] ??= { values: {} });
    wait.values[key] = value;
    clearTimeout(wait.timer);
    wait.timer = setTimeout(async () => {
      const values = wait.values;
      wait.values = {};
      try {
        await callWS({ type: "hanode/settings/save", group, values });
        setSharedVersion((v) => v + 1);
      } catch (error) {
        notify(errorText(error), true);
      }
    }, 400);
  };

  const current = drafts.find((d) => d.key === selected) ?? null;

  const addDraft = (flow: Flow) => {
    const key = `draft-${uid()}`;
    setDrafts((all) => [...all, { key, flow, saved: null }]);
    setSelected(key);
    if (narrow) setListOpen(false);
  };

  const create = (name: string, platform: Platform) => {
    const options = platform === "select" ? { options: ["Option 1", "Option 2"] } : {};
    addDraft({ name, platform, options, graph: starter(platform) });
    setCreating(false);
  };

  const update = (key: string, flow: Flow) =>
    setDrafts((all) => all.map((d) => (d.key === key ? { ...d, flow } : d)));

  const save = async (draft: Draft) => {
    setSaving(true);
    const { id, name, platform, options, graph } = draft.flow;
    const cleaned = options.options
      ? { ...options, options: options.options.map((o) => o.trim()).filter(Boolean) }
      : options;
    try {
      const saved = await callWS<Flow>({
        type: "hanode/flows/save",
        flow: { id: id ?? null, name, platform, options: cleaned, graph },
      });
      // La clé reste la même pour ne pas réinitialiser l'éditeur.
      setDrafts((all) =>
        all.map((d) => {
          if (d.key !== draft.key) return d;
          const flow = { ...d.flow, id: saved.id, entity_id: saved.entity_id, name: d.flow.name.trim() };
          return { key: d.key, flow, saved: snapshot({ ...draft.flow, name: draft.flow.name.trim() }) };
        }),
      );
      notify(id ? "Entité mise à jour" : `Entité créée : ${saved.entity_id ?? saved.name}`);
    } catch (error) {
      notify(errorText(error), true);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (draft: Draft) => {
    try {
      if (draft.flow.id) await callWS({ type: "hanode/flows/delete", flow_id: draft.flow.id });
      const rest = drafts.filter((d) => d.key !== draft.key);
      setDrafts(rest);
      setSelected(rest[0]?.key ?? null);
      notify("Entité supprimée");
    } catch (error) {
      notify(errorText(error), true);
    }
  };

  const importFlow = (draft: Draft, text: unknown) => {
    try {
      const data = JSON.parse(String(text));
      if (!Array.isArray(data?.graph?.nodes) || !Array.isArray(data?.graph?.edges)) throw new Error("graphe manquant");
      if (data.platform !== draft.flow.platform) {
        addDraft({
          name: data.name ?? "Import",
          platform: data.platform in PLATFORMS ? data.platform : "sensor",
          options: data.options ?? {},
          graph: data.graph,
        });
      } else {
        update(draft.key, { ...draft.flow, options: data.options ?? {}, graph: data.graph });
        setRevision((v) => v + 1);
      }
      notify("Graphe importé : vérifiez puis enregistrez");
    } catch (error) {
      notify(`Fichier invalide : ${errorText(error)}`, true);
    }
  };

  if (loadError) return <div className="p-6 text-destructive">Impossible de charger HANode : {loadError}</div>;
  if (!info) return <div className="flex h-full items-center justify-center text-muted-foreground">Chargement…</div>;

  const showList = listOpen || !current;

  return (
    <TooltipProvider delayDuration={400}>
      <div className="flex h-full">
        {showList && (
          <FlowList
            className={cn(narrow && "w-full")}
            drafts={drafts}
            selected={selected}
            narrow={narrow}
            onMenu={onMenu}
            onSelect={(key) => {
              setSelected(key);
              if (narrow) setListOpen(false);
            }}
            onCreate={() => setCreating(true)}
          />
        )}
        {narrow && showList ? null : current ? (
          <Editor
            key={`${current.key}-${revision}`}
            info={info}
            shared={shared}
            sharedVersion={sharedVersion}
            onShared={setShared}
            flow={current.flow}
            dirty={isDirty(current)}
            saving={saving}
            narrow={narrow}
            onMenu={onMenu}
            onToggleList={() => setListOpen((v) => !v)}
            onChange={(flow) => update(current.key, flow)}
            onSave={() => save(current)}
            onDelete={() => remove(current)}
            onDuplicate={() => {
              const { name, platform, options, graph } = current.flow;
              addDraft(structuredClone({ name: `${name} (copie)`, platform, options, graph }));
            }}
            onImport={(text) => importFlow(current, text)}
            onReset={async () => {
              try {
                await callWS({ type: "hanode/flows/reset", flow_id: current.flow.id });
                notify("Mémoire vidée");
              } catch (error) {
                notify(errorText(error), true);
              }
            }}
          />
        ) : (
          <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
            <Workflow className="size-10 text-muted-foreground" />
            <div className="flex flex-col gap-1">
              <h1 className="text-lg font-semibold">Créez votre première entité</h1>
              <p className="max-w-sm text-sm text-muted-foreground">
                Reliez des entités à des calculs, de la logique ou des actions, et publiez le résultat dans Home Assistant.
              </p>
            </div>
            <Button onClick={() => setCreating(true)}>
              <Plus /> Nouvelle entité
            </Button>
          </main>
        )}
      </div>
      <CreateDialog open={creating} onClose={() => setCreating(false)} onCreate={create} />
      {toast && (
        <div
          role="status"
          className={cn(
            "fixed bottom-4 right-4 z-50 max-w-sm rounded-lg border bg-popover px-4 py-3 text-sm shadow-lg",
            toast.error && "border-destructive text-destructive",
          )}
        >
          {toast.text}
        </div>
      )}
    </TooltipProvider>
  );
}
