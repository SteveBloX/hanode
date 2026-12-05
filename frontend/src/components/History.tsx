/* Retour dans le temps : rejoue le graphe sur une période et se déplace dedans. */
import { ChevronLeft, ChevronRight, Radio, TriangleAlert } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { affectedNodes, mergeHistory, signatures } from "../incremental";
import { callWS, cn, errorText, formatValue, shortState, useHass } from "../lib";
import type { Flow, HistoryData } from "../types";
import { Button, Input, Tooltip } from "../ui";
import { Chart, formatWithUnit } from "./Chart";

const RANGES = [
  { hours: 1, label: "1 h" },
  { hours: 6, label: "6 h" },
  { hours: 24, label: "24 h" },
  { hours: 72, label: "3 j" },
  { hours: 168, label: "7 j" },
];

const now = () => Date.now() / 1000;

interface Query {
  hours: number;
  end: number;
  /** Instant demandé précisément, ajouté aux images. */
  at?: number;
}

/** `flow` est relu à chaque demande ; `logicKey` signale que le graphe a changé. */
export function useTimeline(flow: () => Flow, logicKey: string, version = 0) {
  const [query, setQuery] = useState<Query | null>(null);
  const [data, setData] = useState<HistoryData | null>(null);
  const [cursor, setCursor] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /** Ce qui a produit `data`, pour ne recalculer que les différences. */
  const computed = useRef<{ query: Query; options: string; nodes: Record<string, string>; data: HistoryData } | null>(null);

  useEffect(() => {
    if (!query) return;
    let stale = false;
    const timer = setTimeout(async () => {
      const { id, platform, options, graph } = flow();
      const nodes = signatures(graph);
      // Un changement des réglages communs impose de tout recalculer.
      const optionsKey = JSON.stringify([options, version]);
      const last = computed.current;
      const same = last && last.query === query && last.options === optionsKey ? last : null;
      const only = same ? affectedNodes(graph, same.nodes, nodes) : null;
      const keep = (result: HistoryData) => {
        computed.current = { query, options: optionsKey, nodes, data: result };
        setData(result);
        setError(null);
      };
      const request = (only: string[] | null, range: { start: number; end: number }) =>
        callWS<HistoryData>({
          type: "hanode/history",
          flow: { id: id ?? null, platform, options, graph },
          ...range,
          ...(query.at ? { at: query.at } : {}),
          ...(only ? { only } : {}),
        });
      const full = { start: query.end - query.hours * 3600, end: query.end };

      // Rien à calculer (nœud supprimé, ou retour à l'état précédent).
      if (same && only && !only.length) {
        keep(mergeHistory(same.data, null, graph)!);
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        let result: HistoryData | null = null;
        if (same && only) {
          const patch = await request(only, { start: same.data.start, end: same.data.end });
          result = mergeHistory(same.data, patch, graph);
        }
        result ??= await request(null, full);
        if (stale) return;
        keep(result);
      } catch (error) {
        if (!stale) setError(errorText(error));
      }
      if (!stale) setLoading(false);
    }, 200);
    return () => {
      stale = true;
      clearTimeout(timer);
    };
  }, [query, logicKey]);

  /** Image la plus proche du curseur. */
  const index = useMemo(() => {
    const frames = data?.frames ?? [];
    let best = 0;
    frames.forEach((frame, i) => {
      if (Math.abs(frame.t - cursor) < Math.abs(frames[best].t - cursor)) best = i;
    });
    return best;
  }, [data, cursor]);

  return {
    active: query !== null,
    hours: query?.hours ?? 24,
    data,
    index,
    frame: query ? (data?.frames[index] ?? null) : null,
    cursor,
    loading,
    error,
    open() {
      const end = now();
      // On part du présent, puis on remonte avec le curseur.
      setCursor(end);
      setQuery({ hours: 24, end });
    },
    close() {
      computed.current = null;
      setQuery(null);
      setData(null);
      setError(null);
    },
    setRange(hours: number) {
      const end = now();
      const at = Math.max(end - hours * 3600, cursor);
      setCursor(at);
      setQuery({ hours, end, at });
    },
    seek(i: number) {
      const frame = data?.frames[Math.max(0, Math.min(i, data.frames.length - 1))];
      if (frame) setCursor(frame.t);
    },
    goTo(time: number) {
      if (!query) return;
      const at = Math.min(time, now());
      const inside = at >= query.end - query.hours * 3600 && at <= query.end;
      const end = inside ? query.end : Math.min(now(), at + query.hours * 1800);
      setCursor(at);
      setQuery({ hours: query.hours, end, at });
    },
  };
}

export type Timeline = ReturnType<typeof useTimeline>;

const pad = (n: number) => String(n).padStart(2, "0");

const toLocalInput = (time: number) => {
  const d = new Date(time * 1000);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

export const formatTime = (time: number) =>
  new Date(time * 1000).toLocaleString("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

export function HistoryBar({
  timeline,
  series,
  labelOf,
}: {
  timeline: Timeline;
  /** Nom affiché d'un nœud (déclencheurs). */
  labelOf?: (nodeId: string) => string;
  /** Ce que trace la courbe : le résultat, ou le nœud sélectionné. */
  series: {
    label: string;
    key: string;
    unit?: string;
    pick: (frame: HistoryData["frames"][number]) => unknown;
  };
}) {
  const { data, index, frame, cursor, hours } = timeline;
  const states = useHass((hass) => hass.states);
  const [draft, setDraft] = useState<string | null>(null);
  const points = (data?.frames ?? []).map((f) => ({
    t: f.t,
    value: series.pick(f) ?? null,
    range: f.ranges[series.key],
  }));
  const time = frame?.t ?? cursor;
  const value = frame ? series.pick(frame) : undefined;
  const unit = series.unit || undefined;

  return (
    <section className="flex shrink-0 flex-col gap-2 border-t bg-card px-3 py-2" aria-label="Historique">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex rounded-md border p-0.5" role="group" aria-label="Période">
          {RANGES.map((range) => (
            <button
              key={range.hours}
              type="button"
              aria-pressed={range.hours === hours}
              onClick={() => timeline.setRange(range.hours)}
              className={cn("rounded-sm px-2 py-0.5 text-xs", range.hours === hours ? "bg-accent font-medium" : "text-muted-foreground")}
            >
              {range.label}
            </button>
          ))}
        </div>
        <Button variant="outline" size="icon-sm" title="Instant précédent" onClick={() => timeline.seek(index - 1)}>
          <ChevronLeft />
        </Button>
        <Input
          type="datetime-local"
          aria-label="Aller à la date et l'heure"
          className="h-7 w-48 px-2 text-xs"
          value={draft ?? toLocalInput(time)}
          max={toLocalInput(now())}
          onChange={(event) => {
            setDraft(event.target.value);
            const picked = new Date(event.target.value).getTime() / 1000;
            // Ignore les saisies incomplètes (année en cours de frappe…).
            if (picked > now() - 400 * 86400) timeline.goTo(picked);
          }}
          onBlur={() => setDraft(null)}
        />
        <Button variant="outline" size="icon-sm" title="Instant suivant" onClick={() => timeline.seek(index + 1)}>
          <ChevronRight />
        </Button>
        <span className="min-w-0 truncate text-xs">
          <span className="text-muted-foreground">{series.label} : </span>
          <span className="font-mono font-semibold">
            {!frame ? "…" : typeof value === "number" ? formatWithUnit(value, unit) : formatValue(value)}
          </span>
        </span>
        {timeline.loading && <span className="text-xs text-muted-foreground">Calcul…</span>}
        {!!data?.warnings.length && (
          <Tooltip label={data.warnings.map((w) => <div key={w}>{w}</div>)}>
            <span className="text-amber-500" aria-label={data.warnings.join(". ")}>
              <TriangleAlert className="size-4" />
            </span>
          </Tooltip>
        )}
        <Button size="sm" className="ml-auto h-7" onClick={timeline.close}>
          <Radio /> Retour au direct
        </Button>
      </div>

      {timeline.error ? (
        <p className="text-xs text-destructive">{timeline.error}</p>
      ) : (
        <Chart
          points={points}
          index={index}
          onSeek={timeline.seek}
          unit={unit}
          label={series.label}
          formatTime={formatTime}
          markers={(data?.fired ?? []).map((run) => run.t)}
        />
      )}

      {data?.fired && (
        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">
            {data.fired.length
              ? `${data.fired.length} déclenchement${data.fired.length > 1 ? "s" : ""} simulé${data.fired.length > 1 ? "s" : ""} (rien n'a été exécuté)`
              : "Aucun déclenchement sur cette période"}
          </span>
          {data.fired.length > 0 && (
            <div className="flex max-h-24 flex-col gap-0.5 overflow-y-auto">
              {data.fired.map((run, i) => {
                const calls = run.actions.filter((a): a is Extract<typeof a, { service: string }> => "service" in a);
                return (
                  <button
                    key={`${run.t}-${i}`}
                    type="button"
                    onClick={() => timeline.goTo(run.t)}
                    title={run.trace.join("\n")}
                    className="flex items-center gap-2 rounded-sm px-1.5 py-0.5 text-left text-xs hover:bg-accent"
                  >
                    <span className="size-2 shrink-0 rounded-full bg-amber-500" />
                    <span className="shrink-0 font-mono">{formatTime(run.t)}</span>
                    <span className="shrink-0 font-medium">{labelOf?.(run.trigger) ?? run.trigger}</span>
                    <span className="min-w-0 truncate text-muted-foreground">
                      {calls.length
                        ? calls.map((a) => `${a.service}${a.targets.length ? ` → ${a.targets.join(", ")}` : ""}`).join(" · ")
                        : run.trace[run.trace.length - 1] ?? "aucune action"}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {frame && Object.keys(frame.states).length > 0 && (
        <div className="flex max-h-14 flex-wrap gap-1 overflow-y-auto">
          {Object.entries(frame.states).map(([id, past]) => (
            <span key={id} title={id} className="rounded-sm border px-1.5 py-0.5 text-xs">
              <span className="text-muted-foreground">{states[id]?.attributes.friendly_name ?? id} </span>
              <span className="font-mono font-medium">{shortState(past.state, past.unit ?? undefined)}</span>
            </span>
          ))}
        </div>
      )}
    </section>
  );
}
