import { Bot, Box, ChevronDown, CornerDownRight, EyeOff, Menu, Plus, Search, Workflow } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Editor, snapshot } from "./components/Editor";
import { useEntityDrag } from "./entityDrag";
import { MdiIcon } from "./components/IconPicker";
import { AUTOMATION_META, ago, callWS, cn, errorText, kindMeta, PLATFORMS, shortState, uid, useHass } from "./lib";
import type { Flow, Graph, Info, JournalEntry, Platform, Shared } from "./types";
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

/** Un déclencheur déjà relié à une action. */
function automationStarter(): Graph {
  const trigger = node(uid(), "when_state", 40, 80);
  const action = node(uid(), "call_service", 460, 80);
  return { nodes: [trigger, action], edges: [edge(trigger.id, "exec", action.id, "exec")] };
}

type Tab = "entities" | "automations";

const TABS: { id: Tab; label: string }[] = [
  { id: "entities", label: "Entités" },
  { id: "automations", label: "Automatisations" },
];

const isAutomation = (flow: Flow) => flow.platform === "automation";
const tabOf = (flow: Flow): Tab => (isAutomation(flow) ? "automations" : "entities");

interface Draft {
  key: string;
  flow: Flow;
  /** Version enregistrée, pour détecter les modifications. */
  saved: string | null;
}

const fromServer = (flow: Flow): Draft => ({ key: flow.id!, flow, saved: snapshot(flow) });

const isDirty = (draft: Draft) => draft.saved !== snapshot(draft.flow);

function CreateDialog({
  tab,
  open,
  onClose,
  onCreate,
}: {
  tab: Tab;
  open: boolean;
  onClose: () => void;
  onCreate: (name: string, platform: Platform | "automation") => void;
}) {
  return (
    <Dialog
      open={open}
      onOpenChange={(v) => !v && onClose()}
      title={tab === "automations" ? "Nouvelle automatisation" : "Nouvelle entité"}
      description={tab === "automations" ? "Des déclencheurs, des conditions et des actions, dans un graphe." : "Chaque entité possède son propre graphe."}
    >
      <CreateForm automation={tab === "automations"} onCreate={onCreate} />
    </Dialog>
  );
}

/** Monté à chaque ouverture : le formulaire repart toujours vide. */
function CreateForm({ automation, onCreate }: { automation: boolean; onCreate: (name: string, platform: Platform | "automation") => void }) {
  const [name, setName] = useState("");
  const [platform, setPlatform] = useState<Platform>("sensor");
  return (
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (name.trim()) onCreate(name.trim(), automation ? "automation" : platform);
        }}
      >
        <Field label="Nom">
          <Input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={automation ? "Chauffe-eau au soleil" : "Puissance totale"}
          />
        </Field>
        {!automation && <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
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
        </div>}
        <Button type="submit" disabled={!name.trim()}>
          Continuer
        </Button>
      </form>
  );
}

function TabBar({ tab, onTab, drafts }: { tab: Tab; onTab: (tab: Tab) => void; drafts: Draft[] }) {
  return (
    <div role="tablist" className="grid grid-cols-2 gap-1 border-b p-2">
      {TABS.map(({ id, label }) => {
        const count = drafts.filter((d) => tabOf(d.flow) === id).length;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => onTab(id)}
            className={cn(
              "flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium transition-colors",
              tab === id ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-accent/50",
            )}
          >
            {label}
            <span className="text-[11px] font-normal text-muted-foreground">{count}</span>
          </button>
        );
      })}
    </div>
  );
}

function FlowList({
  tab,
  onTab,
  drafts,
  selected,
  onSelect,
  onCreate,
  className,
  narrow,
  onMenu,
}: {
  tab: Tab;
  onTab: (tab: Tab) => void;
  drafts: Draft[];
  selected: string | null;
  onSelect: (key: string) => void;
  onCreate: () => void;
  className?: string;
  narrow: boolean;
  onMenu: () => void;
}) {
  const [query, setQuery] = useState("");
  const drag = useEntityDrag();
  // Catégories repliées, gardées d'une visite à l'autre.
  const [folded, setFolded] = useState<string[]>(() => JSON.parse(localStorage.getItem("hanode.folded") ?? "[]"));
  const toggleFold = (key: string) =>
    setFolded((all) => {
      const next = all.includes(key) ? all.filter((k) => k !== key) : [...all, key];
      localStorage.setItem("hanode.folded", JSON.stringify(next));
      return next;
    });
  const states = useHass((hass) => hass.states);
  const filtered = drafts
    .filter((d) => tabOf(d.flow) === tab)
    .filter((d) => `${d.flow.name} ${d.flow.entity_id ?? ""}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => a.flow.name.localeCompare(b.flow.name));

  const row = (draft: Draft, icon: typeof Workflow, detail: React.ReactNode) => {
    const Icon = icon;
    return (
      <button
        key={draft.key}
        type="button"
        onPointerDown={(event) => draft.flow.entity_id && drag.start(draft.flow.entity_id, draft.flow.name, event)}
        onClick={() => !drag.wasDragged() && onSelect(draft.key)}
        className={cn(
          "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent",
          draft.key === selected && "bg-accent font-medium",
        )}
      >
        {/* L'icône choisie dans les réglages, sinon celle du type d'entité. */}
        {draft.flow.options?.icon ? (
          <MdiIcon icon={draft.flow.options.icon} className="size-4 text-muted-foreground" />
        ) : (
          <Icon className="size-4 shrink-0 text-muted-foreground" />
        )}
        <span className="min-w-0 flex-1 truncate">{draft.flow.name}</span>
        {!draft.flow.id ? (
          <Badge>brouillon</Badge>
        ) : isDirty(draft) ? (
          <span className="size-2 shrink-0 rounded-full bg-amber-500" title="Modifications non enregistrées" />
        ) : (
          detail
        )}
      </button>
    );
  };


  const automationRow = (draft: Draft) =>
    row(
      draft,
      AUTOMATION_META.icon,
      draft.flow.enabled === false ? (
        <Badge>désactivée</Badge>
      ) : (
        draft.flow.last_triggered && (
          <span className="max-w-28 truncate text-xs text-muted-foreground">{ago(draft.flow.last_triggered)}</span>
        )
      ),
    );

  const entityRow = (draft: Draft) => {
    const state = draft.flow.entity_id ? states[draft.flow.entity_id] : undefined;
    return (
      <div key={draft.key}>
        {row(
          draft,
          PLATFORMS[draft.flow.platform as Platform].icon,
          draft.flow.platform !== "button" && (
            <span className="max-w-28 truncate text-xs text-muted-foreground">
              {state ? shortState(state.state, state.attributes.unit_of_measurement) : ""}
            </span>
          ),
        )}
        {/* Sous-entités : listées sous leur entité, glissables comme elle. */}
        {(draft.flow.sub_entities ?? [])
          .filter((sub) => sub.entity_id)
          .map((sub) => {
            const substate = states[sub.entity_id!];
            return (
              <button
                key={sub.key}
                type="button"
                title={sub.entity_id!}
                onPointerDown={(event) => drag.start(sub.entity_id!, `${draft.flow.name} › ${sub.name}`, event)}
                onClick={() => !drag.wasDragged() && onSelect(draft.key)}
                className="ml-4 flex w-[calc(100%-1rem)] items-center gap-2 rounded-md border-l py-1 pl-3 pr-2 text-left text-[13px] text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                <CornerDownRight className="size-3.5 shrink-0" />
                <span className="min-w-0 flex-1 truncate">{sub.name}</span>
                {!sub.expose && <EyeOff className="size-3 shrink-0" aria-label="Masquée dans Home Assistant" />}
                <span className="max-w-20 truncate text-xs">
                  {substate ? shortState(substate.state, substate.attributes.unit_of_measurement) : ""}
                </span>
              </button>
            );
          })}
      </div>
    );
  };

  // Catégories choisies par l'utilisateur ; à défaut, regroupement par type d'entité.
  const byFolder = filtered.some((d) => d.flow.folder);
  const groups: { key: string; label: string | null; items: Draft[] }[] = byFolder
    ? [...new Set(filtered.map((d) => d.flow.folder || ""))]
        .sort((a, b) => (a === "" ? 1 : b === "" ? -1 : a.localeCompare(b)))
        .map((folder) => ({
          key: `${tab}:${folder}`,
          label: folder || "Sans catégorie",
          items: filtered.filter((d) => (d.flow.folder || "") === folder),
        }))
    : tab === "automations"
      ? [{ key: "all", label: null, items: filtered }]
      : (Object.keys(PLATFORMS) as Platform[])
          .map((platform) => ({
            key: `${tab}:type:${platform}`,
            label: PLATFORMS[platform].label,
            items: filtered.filter((d) => d.flow.platform === platform),
          }))
          .filter((g) => g.items.length);
  return (
    <nav className={cn("flex w-72 shrink-0 flex-col border-r bg-card", className)}>
      {drag.ghost && (
        <div
          className="pointer-events-none fixed z-50 flex items-center gap-2 rounded-md border bg-popover px-2 py-1.5 text-[13px] shadow-lg"
          style={{ left: drag.ghost.x + 8, top: drag.ghost.y + 8 }}
        >
          <Box className="size-4 text-muted-foreground" />
          {drag.ghost.label}
        </div>
      )}
      <div className="flex h-14 shrink-0 items-center gap-2 border-b px-3">
        {narrow && (
          <Button variant="ghost" size="icon" onClick={onMenu} title="Menu Home Assistant">
            <Menu />
          </Button>
        )}
        <Workflow className="size-5" />
        <span className="font-semibold">HANode</span>
        <Button size="sm" className="ml-auto" onClick={onCreate}>
          <Plus /> {tab === "automations" ? "Automatisation" : "Entité"}
        </Button>
      </div>
      <TabBar tab={tab} onTab={onTab} drafts={drafts} />
      <div className="relative p-2">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input className="h-8 pl-8 text-xs" placeholder="Filtrer…" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <div className="flex-1 overflow-y-auto px-2 pb-2">
        {groups.map((group) => {
          const closed = group.label !== null && folded.includes(group.key);
          return (
            <div key={group.key} className="mb-3">
              {group.label !== null && (
                <button
                  type="button"
                  aria-expanded={!closed}
                  onClick={() => toggleFold(group.key)}
                  className="flex w-full items-center gap-1 px-2 pb-1 text-left text-[11px] font-semibold uppercase tracking-wide text-muted-foreground hover:text-foreground"
                >
                  <ChevronDown className={cn("size-3.5 transition-transform", closed && "-rotate-90")} />
                  <span className="min-w-0 flex-1 truncate">{group.label}</span>
                  <span className="font-normal normal-case">{group.items.length}</span>
                </button>
              )}
              {!closed && group.items.map((draft) => (tab === "automations" ? automationRow(draft) : entityRow(draft)))}
            </div>
          );
        })}
        {!filtered.length && (
          <p className="px-2 py-4 text-center text-xs text-muted-foreground">
            {tab === "automations" ? "Aucune automatisation pour l'instant." : "Aucune entité pour l'instant."}
          </p>
        )}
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
  const [tab, setTab] = useState<Tab>("entities");
  /** Chaque onglet se souvient de son élément ouvert. */
  const [selection, setSelection] = useState<Record<Tab, string | null>>({ entities: null, automations: null });
  const selected = selection[tab];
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
        const [info, flows, automations] = await Promise.all([
          callWS<Info>({ type: "hanode/info" }),
          callWS<Flow[]>({ type: "hanode/flows/list" }),
          callWS<Flow[]>({ type: "hanode/automations/list" }),
        ]);
        setInfo(info);
        setSharedValues(info.shared);
        setDrafts([...flows, ...automations].map(fromServer));
        setSelection({ entities: flows[0]?.id ?? null, automations: automations[0]?.id ?? null });
        if (!flows.length && automations.length) setTab("automations");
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

  const select = (key: string | null, forTab = tab) => setSelection((all) => ({ ...all, [forTab]: key }));

  const current = drafts.find((d) => d.key === selected && tabOf(d.flow) === tab) ?? null;

  const addDraft = (flow: Flow) => {
    const key = `draft-${uid()}`;
    setDrafts((all) => [...all, { key, flow, saved: null }]);
    setTab(tabOf(flow));
    select(key, tabOf(flow));
    if (narrow) setListOpen(false);
  };

  const create = (name: string, platform: Platform | "automation") => {
    if (platform === "automation") {
      addDraft({ name, platform, options: {}, mode: "single", graph: automationStarter() });
    } else {
      const options = platform === "select" ? { options: ["Option 1", "Option 2"] } : {};
      addDraft({ name, platform, options, graph: starter(platform) });
    }
    setCreating(false);
  };

  const update = (key: string, flow: Flow) =>
    setDrafts((all) => all.map((d) => (d.key === key ? { ...d, flow } : d)));

  const save = async (draft: Draft) => {
    setSaving(true);
    const { id, name, platform, options, graph, mode } = draft.flow;
    const automation = platform === "automation";
    const cleaned = options.options
      ? { ...options, options: options.options.map((o) => o.trim()).filter(Boolean) }
      : options;
    try {
      const saved = await callWS<Flow>(
        automation
          ? { type: "hanode/automations/save", automation: { id: id ?? null, name, mode, graph, folder: draft.flow.folder || null } }
          : { type: "hanode/flows/save", flow: { id: id ?? null, name, platform, options: cleaned, graph, folder: draft.flow.folder || null } },
      );
      // La clé reste la même pour ne pas réinitialiser l'éditeur.
      setDrafts((all) =>
        all.map((d) => {
          if (d.key !== draft.key) return d;
          const flow = { ...d.flow, id: saved.id, entity_id: saved.entity_id, sub_entities: saved.sub_entities, enabled: saved.enabled, name: d.flow.name.trim() };
          return { key: d.key, flow, saved: snapshot({ ...draft.flow, name: draft.flow.name.trim() }) };
        }),
      );
      notify(
        automation
          ? id ? "Automatisation mise à jour" : "Automatisation créée"
          : id ? "Entité mise à jour" : `Entité créée : ${saved.entity_id ?? saved.name}`,
      );
    } catch (error) {
      notify(errorText(error), true);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (draft: Draft) => {
    const automation = isAutomation(draft.flow);
    try {
      if (draft.flow.id) {
        await callWS(
          automation
            ? { type: "hanode/automations/delete", automation_id: draft.flow.id }
            : { type: "hanode/flows/delete", flow_id: draft.flow.id },
        );
      }
      const rest = drafts.filter((d) => d.key !== draft.key);
      setDrafts(rest);
      select(rest.find((d) => tabOf(d.flow) === tab)?.key ?? null);
      notify(automation ? "Automatisation supprimée" : "Entité supprimée");
    } catch (error) {
      notify(errorText(error), true);
    }
  };

  const enable = async (draft: Draft, enabled: boolean) => {
    try {
      const saved = await callWS<Flow>({ type: "hanode/automations/enable", automation_id: draft.flow.id, enabled });
      setDrafts((all) => all.map((d) => (d.key === draft.key ? { ...d, flow: { ...d.flow, enabled: saved.enabled } } : d)));
      notify(saved.enabled ? "Automatisation activée" : "Automatisation désactivée");
    } catch (error) {
      notify(errorText(error), true);
    }
  };

  const run = async (draft: Draft, nodeId: string) => {
    try {
      const entry = await callWS<JournalEntry>({ type: "hanode/automations/run", automation_id: draft.flow.id, node_id: nodeId });
      if (entry.status === "error" || entry.status === "skipped") notify(entry.error ?? "Non exécutée", entry.status === "error");
      else if (entry.status === "running") notify("Exécution en cours… voir le journal");
      else notify(entry.steps.length ? `Exécutée : ${entry.steps.join(" → ")}` : "Exécutée : aucune action n'est reliée à ce déclencheur");
      setDrafts((all) => all.map((d) => (d.key === draft.key ? { ...d, flow: { ...d.flow, last_triggered: entry.t } } : d)));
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
          platform: data.platform in PLATFORMS || data.platform === "automation" ? data.platform : "sensor",
          options: data.options ?? {},
          mode: data.platform === "automation" ? (data.mode ?? "single") : undefined,
          graph: data.graph,
        });
      } else {
        update(draft.key, { ...draft.flow, options: data.options ?? {}, mode: data.mode ?? draft.flow.mode, graph: data.graph });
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
  const automations = tab === "automations";
  const EmptyIcon = automations ? kindMeta("automation").icon : Workflow;

  return (
    <TooltipProvider delayDuration={400}>
      <div className="flex h-full">
        {showList && (
          <FlowList
            className={cn(narrow && "w-full")}
            tab={tab}
            onTab={setTab}
            drafts={drafts}
            selected={selected}
            narrow={narrow}
            onMenu={onMenu}
            onSelect={(key) => {
              select(key);
              if (narrow) setListOpen(false);
            }}
            onCreate={() => setCreating(true)}
          />
        )}
        {narrow && showList ? null : current ? (
          <Editor
            key={`${current.key}-${revision}`}
            info={info}
            folders={[...new Set(drafts.map((d) => d.flow.folder).filter((f): f is string => !!f))].sort()}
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
            onEnable={(enabled) => enable(current, enabled)}
            onRun={(nodeId) => run(current, nodeId)}
            onDuplicate={() => {
              const { name, platform, options, graph, mode } = current.flow;
              addDraft(structuredClone({ name: `${name} (copie)`, platform, options, graph, mode }));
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
            <EmptyIcon className="size-10 text-muted-foreground" />
            <div className="flex flex-col gap-1">
              <h1 className="text-lg font-semibold">
                {automations ? "Créez votre première automatisation" : "Créez votre première entité"}
              </h1>
              <p className="max-w-sm text-sm text-muted-foreground">
                {automations
                  ? "Choisissez ce qui la déclenche (un changement, une heure, une condition), ajoutez des conditions, puis enchaînez des actions."
                  : "Reliez des entités à des calculs, de la logique ou des actions, et publiez le résultat dans Home Assistant."}
              </p>
            </div>
            <Button onClick={() => setCreating(true)}>
              <Plus /> {automations ? "Nouvelle automatisation" : "Nouvelle entité"}
            </Button>
          </main>
        )}
      </div>
      <CreateDialog tab={tab} open={creating} onClose={() => setCreating(false)} onCreate={create} />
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
