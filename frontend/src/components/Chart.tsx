/* Graphe temporel à la manière de Home Assistant : axes, grille, bande min–max, bulle. */
import { type KeyboardEvent, type PointerEvent, useLayoutEffect, useRef, useState } from "react";
import { formatDuration, formatValue, isDuration } from "../lib";

export interface Point {
  t: number;
  /** Valeur exacte à cet instant. */
  value: unknown;
  /** [moyenne, min, max] de la tranche qui se termine ici. */
  range?: [number, number, number];
}

const LINE = "#3b82f6";
const MARGIN = { left: 52, right: 14, top: 18, bottom: 24 };

const TIME_STEPS = [60, 120, 300, 600, 900, 1800, 3600, 7200, 10800, 14400, 21600, 43200, 86400, 172800];

export const formatNumber = (value: number) => value.toLocaleString("fr-FR", { maximumFractionDigits: 2 });

export const formatWithUnit = (value: number, unit?: string) =>
  isDuration(unit) ? formatDuration(value, unit) : unit ? `${formatNumber(value)} ${unit}` : formatNumber(value);

const display = (value: unknown, unit?: string) =>
  typeof value === "number" ? formatWithUnit(value, unit) : formatValue(value);

/** Graduations « rondes » : 0, 200, 400… */
function valueTicks(low: number, high: number, count: number) {
  if (low === high) {
    low -= 1;
    high += 1;
  }
  // Part de zéro quand les valeurs s'en approchent, comme les graphes d'énergie.
  if (low >= 0 && low <= high - low) low = 0;
  const raw = (high - low) / count;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = power * ([1, 2, 2.5, 5, 10].find((f) => f * power >= raw) ?? 10);
  const first = Math.floor(low / step);
  const last = Math.ceil(high / step);
  return Array.from({ length: last - first + 1 }, (_, i) => Number(((first + i) * step).toPrecision(12)));
}

/** Instants ronds en heure locale, espacés d'au moins `spacing` pixels. */
function timeTicks(start: number, end: number, width: number, spacing = 72) {
  const step = TIME_STEPS.find((s) => (s / (end - start)) * width >= spacing) ?? TIME_STEPS[TIME_STEPS.length - 1];
  const offset = new Date(end * 1000).getTimezoneOffset() * 60;
  const ticks: { t: number; label: string; day: boolean }[] = [];
  for (let t = Math.ceil((start - offset) / step) * step + offset; t <= end; t += step) {
    const date = new Date(t * 1000);
    const day = date.getHours() === 0 && date.getMinutes() === 0;
    ticks.push({
      t,
      day,
      label: day
        ? date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" })
        : date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
    });
  }
  return ticks;
}

function useWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const element = ref.current!;
    const observer = new ResizeObserver(() => setWidth(element.clientWidth));
    observer.observe(element);
    setWidth(element.clientWidth);
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
}

export function Chart({
  points,
  index,
  onSeek,
  unit,
  label,
  formatTime,
  markers = [],
}: {
  /** Instants à signaler par un trait (déclenchements simulés). */
  markers?: number[];
  points: Point[];
  index: number;
  onSeek: (index: number) => void;
  unit?: string;
  label: string;
  formatTime: (time: number) => string;
}) {
  const [ref, width] = useWidth();
  const [hover, setHover] = useState<number | null>(null);
  const height = width < 500 ? 140 : 190;
  const innerWidth = Math.max(1, width - MARGIN.left - MARGIN.right);
  const innerHeight = height - MARGIN.top - MARGIN.bottom;
  const bottom = MARGIN.top + innerHeight;

  const start = points[0]?.t ?? 0;
  const end = points[points.length - 1]?.t ?? 1;
  const x = (t: number) => MARGIN.left + ((t - start) / Math.max(1, end - start)) * innerWidth;

  const known = points.filter((p) => p.value !== null && p.value !== undefined);
  const numeric =
    points.some((p) => p.range || typeof p.value === "number") && known.every((p) => typeof p.value === "number");

  // [moyenne, min, max] par point, ou null quand il n'y a pas de donnée.
  const series = points.map(
    (p) => p.range ?? (typeof p.value === "number" ? ([p.value, p.value, p.value] as const) : null),
  );
  const present = series.filter((s) => s !== null);
  const ticks =
    numeric && present.length
      ? valueTicks(Math.min(...present.map((s) => s[1])), Math.max(...present.map((s) => s[2])), height < 160 ? 3 : 5)
      : [];
  const low = ticks[0] ?? 0;
  const high = ticks[ticks.length - 1] ?? 1;
  const y = (v: number) => bottom - ((v - low) / (high - low || 1)) * innerHeight;

  // Courbe des moyennes et bande min–max, interrompues sur les trous.
  let line = "";
  let band = "";
  if (numeric) {
    let run: number[] = [];
    const flush = () => {
      if (run.length) {
        const at = (i: number, k: 0 | 1 | 2) => `${x(points[i].t).toFixed(1)},${y(series[i]![k]).toFixed(1)}`;
        line += `M${run.map((i) => at(i, 0)).join("L")}`;
        band += `M${run.map((i) => at(i, 2)).join("L")}L${[...run].reverse().map((i) => at(i, 1)).join("L")}Z`;
      }
      run = [];
    };
    series.forEach((s, i) => (s ? run.push(i) : flush()));
    flush();
  }

  // Vrai/faux et textes : une bande par période de valeur identique.
  const periods: { from: number; to: number; value: unknown }[] = [];
  if (!numeric) {
    points.forEach((p, i) => {
      const last = periods[periods.length - 1];
      if (last && formatValue(last.value) === formatValue(p.value)) last.to = i;
      else periods.push({ from: i, to: i, value: p.value });
    });
  }

  const nearest = (event: PointerEvent) => {
    const box = event.currentTarget.getBoundingClientRect();
    const time = start + ((event.clientX - box.left - MARGIN.left) / innerWidth) * (end - start);
    let best = 0;
    points.forEach((p, i) => {
      if (Math.abs(p.t - time) < Math.abs(points[best].t - time)) best = i;
    });
    return best;
  };

  const keys = (event: KeyboardEvent) => {
    const jump = event.shiftKey ? 10 : 1;
    const target = {
      ArrowLeft: index - jump,
      ArrowRight: index + jump,
      Home: 0,
      End: points.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    onSeek(Math.max(0, Math.min(points.length - 1, target)));
  };

  const selected = points[index];
  const hovered = hover === null ? null : points[hover];

  return (
    <div ref={ref} className="relative w-full select-none" style={{ height }}>
      {width > 0 && points.length > 0 && (
        <svg
          width={width}
          height={height}
          tabIndex={0}
          role="slider"
          aria-label={`${label} : instant affiché`}
          aria-valuemin={0}
          aria-valuemax={points.length - 1}
          aria-valuenow={index}
          aria-valuetext={selected && `${formatTime(selected.t)} : ${display(selected.value, unit)}`}
          className="cursor-crosshair touch-none rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onKeyDown={keys}
          onPointerDown={(event) => {
            event.currentTarget.focus();
            event.currentTarget.setPointerCapture(event.pointerId);
            onSeek(nearest(event));
          }}
          onPointerMove={(event) => {
            const i = nearest(event);
            setHover(i);
            if (event.buttons === 1) onSeek(i);
          }}
          onPointerLeave={() => setHover(null)}
        >
          {unit && (
            <text x={MARGIN.left - 8} y={10} textAnchor="end" className="fill-muted-foreground text-[11px]">
              {unit}
            </text>
          )}
          {ticks.map((tick) => (
            <g key={tick}>
              <line x1={MARGIN.left} x2={width - MARGIN.right} y1={y(tick)} y2={y(tick)} stroke="hsl(var(--border))" />
              <text x={MARGIN.left - 8} y={y(tick)} dy="0.32em" textAnchor="end" className="fill-muted-foreground text-[11px]">
                {formatNumber(tick)}
              </text>
            </g>
          ))}
          {timeTicks(start, end, innerWidth).map((tick) => (
            <g key={tick.t}>
              <line x1={x(tick.t)} x2={x(tick.t)} y1={MARGIN.top} y2={bottom} stroke="hsl(var(--border))" />
              <text
                x={x(tick.t)}
                y={bottom + 16}
                textAnchor="middle"
                className={tick.day ? "fill-foreground text-[11px] font-semibold" : "fill-muted-foreground text-[11px]"}
              >
                {tick.label}
              </text>
            </g>
          ))}
          <line x1={MARGIN.left} x2={width - MARGIN.right} y1={bottom} y2={bottom} stroke="hsl(var(--muted-foreground) / 0.5)" />
          {markers
            .filter((t) => t >= start && t <= end)
            .map((t, i) => (
              <g key={`${t}-${i}`}>
                <line x1={x(t)} x2={x(t)} y1={MARGIN.top} y2={bottom} stroke="#f59e0b" strokeDasharray="3 3" />
                <path d={`M${x(t) - 4},${MARGIN.top - 1}h8l-4,6z`} fill="#f59e0b" />
              </g>
            ))}

          {numeric ? (
            <>
              <path d={band} fill={LINE} opacity={0.18} />
              <path d={line} fill="none" stroke={LINE} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
            </>
          ) : (
            periods.map((period, i) => {
              if (period.value === null || period.value === undefined) return null;
              const from = x(points[period.from].t);
              const to = x(points[Math.min(period.to + 1, points.length - 1)].t);
              const size = Math.max(1, to - from - 2);
              const off = period.value === false;
              return (
                <g key={period.from}>
                  <rect
                    x={from}
                    y={MARGIN.top + innerHeight * 0.2}
                    width={size}
                    height={innerHeight * 0.6}
                    rx={Math.min(4, size / 2)}
                    fill={off ? "hsl(var(--muted-foreground))" : LINE}
                    opacity={off ? 0.25 : period.value === true || i % 2 === 0 ? 0.85 : 0.55}
                  />
                  {size > 48 && (
                    <text x={from + size / 2} y={MARGIN.top + innerHeight / 2} dy="0.32em" textAnchor="middle" className="fill-foreground text-[11px] font-medium">
                      {formatValue(period.value).slice(0, Math.floor(size / 7))}
                    </text>
                  )}
                </g>
              );
            })
          )}

          {hovered && (
            <line x1={x(hovered.t)} x2={x(hovered.t)} y1={MARGIN.top} y2={bottom} stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" />
          )}
          {selected && (
            <g>
              <line x1={x(selected.t)} x2={x(selected.t)} y1={MARGIN.top - 4} y2={bottom} stroke="hsl(var(--foreground))" strokeWidth={1.5} />
              <path d={`M${x(selected.t) - 5},${MARGIN.top - 10}h10l-5,7z`} fill="hsl(var(--foreground))" />
            </g>
          )}
        </svg>
      )}

      {hovered && (
        <div
          className="pointer-events-none absolute top-1 whitespace-nowrap rounded-md border bg-popover px-2.5 py-1.5 text-xs shadow-lg"
          style={
            x(hovered.t) > width / 2 ? { right: width - x(hovered.t) + 10 } : { left: x(hovered.t) + 10 }
          }
        >
          <div className="text-muted-foreground">{formatTime(hovered.t)}</div>
          <div className="flex items-center gap-1.5 font-semibold">
            <span className="size-2 rounded-full" style={{ background: LINE }} />
            {display(hovered.value, unit)}
          </div>
          {hovered.range && hovered.range[1] !== hovered.range[2] && (
            <div className="text-muted-foreground">
              min {display(hovered.range[1], unit)} · moy. {display(hovered.range[0], unit)} · max {display(hovered.range[2], unit)}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
