/* Retour dans le temps : rejoue le graphe sur une période et se déplace dedans. */
import { ChevronLeft, ChevronRight, Radio, TriangleAlert } from "lucide-react";
import { type PointerEvent, useEffect, useMemo, useRef, useState } from "react";
import { callWS, cn, errorText, formatValue, shortState, useHass } from "../lib";
import type { Flow, HistoryData } from "../types";
import { Button, Input, Tooltip } from "../ui";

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
export function useTimeline(flow: () => Flow, logicKey: string) {
  const [query, setQuery] = useState<Query | null>(null);
  const [data, setData] = useState<HistoryData | null>(null);
  const [cursor, setCursor] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query) return;
    let stale = false;
    setLoading(true);
    const timer = setTimeout(async () => {
      const { id, platform, options, graph } = flow();
      try {
        const result = await callWS<HistoryData>({
          type: "hanode/history",
          flow: { id: id ?? null, platform, options, graph },
          start: query.end - query.hours * 3600,
          end: query.end,
          ...(query.at ? { at: query.at } : {}),
        });
        if (stale) return;
        setData(result);
        setError(null);
      } catch (error) {
        if (!stale) setError(errorText(error));
      }
      if (!stale) setLoading(false);
    }, 300);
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

const WIDTH = 1000;
const HEIGHT = 48;

/** Courbe en escalier (nombres) ou bandes (vrai/faux, textes). Une seule série. */
function Plot({ values, index, onSeek }: { values: unknown[]; index: number; onSeek: (index: number) => void }) {
  const numbers = values.map((v) => (typeof v === "number" ? v : null));
  const known = values.filter((v) => v !== null && v !== undefined);
  const numeric = known.length > 0 && known.every((v) => typeof v === "number");
  const defined = numbers.filter((v): v is number => v !== null);
  const min = Math.min(...defined);
  const max = Math.max(...defined);
  const step = WIDTH / Math.max(1, values.length - 1);
  const y = (v: number) => (max === min ? HEIGHT / 2 : HEIGHT - 3 - ((v - min) / (max - min)) * (HEIGHT - 6));

  let path = "";
  if (numeric) {
    let previous: number | null = null;
    numbers.forEach((v, i) => {
      if (v !== null) path += previous === null ? `M${i * step},${y(v)}` : `H${i * step}V${y(v)}`;
      else if (previous !== null) path += `H${i * step}`;
      previous = v;
    });
  }

  // Segments de valeurs identiques.
  const bands: { from: number; to: number; value: unknown }[] = [];
  if (!numeric) {
    values.forEach((value, i) => {
      const last = bands[bands.length - 1];
      if (last && formatValue(last.value) === formatValue(value)) last.to = i;
      else bands.push({ from: i, to: i, value });
    });
  }

  const seek = (event: PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    onSeek(Math.round(((event.clientX - box.left) / box.width) * (values.length - 1)));
  };

  return (
    <div className="flex items-stretch gap-2">
      <div className="flex w-14 shrink-0 flex-col justify-between text-right text-[10px] text-muted-foreground">
        {numeric && (
          <>
            <span className="truncate">{formatValue(max)}</span>
            <span className="truncate">{formatValue(min)}</span>
          </>
        )}
      </div>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        className="mx-2 h-12 min-w-0 flex-1 cursor-crosshair touch-none overflow-visible"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          seek(event);
        }}
        onPointerMove={(event) => event.buttons === 1 && seek(event)}
      >
        <rect width={WIDTH} height={HEIGHT} fill="transparent" />
        <line x1={0} x2={WIDTH} y1={HEIGHT} y2={HEIGHT} stroke="hsl(var(--border))" vectorEffect="non-scaling-stroke" />
        {numeric ? (
          <path d={path} fill="none" stroke="#3b82f6" strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        ) : (
          bands.map(
            (band, i) =>
              band.value !== null &&
              band.value !== undefined && (
                <rect
                  key={band.from}
                  x={band.from * step}
                  width={Math.max(1, (band.to - band.from + 1) * step - 2)}
                  y={band.value === false ? HEIGHT - 6 : 8}
                  height={band.value === false ? 6 : HEIGHT - 8}
                  fill="#3b82f6"
                  opacity={band.value === true || i % 2 === 0 ? 0.7 : 0.4}
                >
                  <title>{formatValue(band.value)}</title>
                </rect>
              ),
          )
        )}
        <line
          x1={index * step}
          x2={index * step}
          y1={-4}
          y2={HEIGHT}
          stroke="hsl(var(--foreground))"
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

export function HistoryBar({
  timeline,
  series,
}: {
  timeline: Timeline;
  /** Ce que trace la courbe : le résultat, ou le nœud sélectionné. */
  series: { label: string; pick: (frame: HistoryData["frames"][number]) => unknown };
}) {
  const { data, index, frame, cursor, hours } = timeline;
  const states = useHass((hass) => hass.states);
  const [draft, setDraft] = useState<string | null>(null);
  const frames = data?.frames ?? [];
  const values = frames.map((f) => series.pick(f) ?? null);
  const time = frame?.t ?? cursor;

  // Flèches du clavier utilisables dès l'ouverture.
  const slider = useRef<HTMLInputElement>(null);
  useEffect(() => slider.current?.focus(), [data === null]);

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
          <span className="font-mono font-semibold">{frame ? formatValue(series.pick(frame)) : "…"}</span>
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
        <>
          <Plot values={values} index={index} onSeek={timeline.seek} />
          <div className="flex items-center gap-2">
            <span className="w-14 shrink-0" />
            <input
              ref={slider}
              type="range"
              aria-label="Instant affiché"
              aria-valuetext={formatTime(time)}
              className="h-4 min-w-0 flex-1 cursor-pointer accent-primary"
              min={0}
              max={Math.max(0, frames.length - 1)}
              value={index}
              onChange={(event) => timeline.seek(Number(event.target.value))}
            />
          </div>
          <div className="flex justify-between pl-16 text-[10px] text-muted-foreground">
            <span>{data && formatTime(data.start)}</span>
            <span>{data && formatTime(data.end)}</span>
          </div>
        </>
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
