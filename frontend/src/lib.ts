import { clsx, type ClassValue } from "clsx";
import {
  Activity,
  Bot,
  CircleDot,
  Hash,
  List,
  type LucideIcon,
  MousePointerClick,
  ToggleRight,
  Type,
} from "lucide-react";
import { useSyncExternalStore } from "react";
import { twMerge } from "tailwind-merge";
import type { FlowKind, Hass, Platform, PortType } from "./types";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const uid = () => Math.random().toString(36).slice(2, 10);

// --- Accès à Home Assistant -------------------------------------------------
// `hass` change à chaque changement d'état : les composants s'abonnent à une
// sélection précise pour ne pas tout redessiner.

let hass: Hass | null = null;
const listeners = new Set<() => void>();

export function setHass(value: Hass) {
  hass = value;
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export function useHass<T>(selector: (hass: Hass) => T): T {
  return useSyncExternalStore(subscribe, () => selector(hass!));
}

export const getHass = () => hass!;

export const callWS = <T = any>(msg: Record<string, unknown>) => hass!.callWS<T>(msg);

export const errorText = (error: unknown): string =>
  (error as { message?: string })?.message ?? String(error);

// --- Présentation ------------------------------------------------------------

export const PLATFORMS: Record<Platform, { label: string; description: string; icon: LucideIcon }> = {
  sensor: { label: "Capteur", description: "Une valeur calculée : nombre ou texte.", icon: Activity },
  binary_sensor: { label: "Capteur binaire", description: "Vrai ou faux selon vos conditions.", icon: CircleDot },
  number: { label: "Nombre", description: "Un réglage numérique qui peut agir.", icon: Hash },
  switch: { label: "Interrupteur", description: "Marche / arrêt avec vos actions.", icon: ToggleRight },
  button: { label: "Bouton", description: "Lance des actions à l'appui.", icon: MousePointerClick },
  select: { label: "Liste", description: "Un choix parmi des options.", icon: List },
  text: { label: "Texte", description: "Un champ texte modifiable.", icon: Type },
};

export const AUTOMATION_META = {
  label: "Automatisation",
  description: "Réagit à un changement, une heure ou une condition, puis agit.",
  icon: Bot,
};

/** Libellé et icône d'une entité ou d'une automatisation. */
export const kindMeta = (kind: FlowKind) => (kind === "automation" ? AUTOMATION_META : PLATFORMS[kind]);

export const TYPE_COLORS: Record<PortType, string> = {
  number: "#3b82f6",
  bool: "#10b981",
  text: "#f59e0b",
  list: "#8b5cf6",
  any: "#94a3b8",
  exec: "#f43f5e",
};

export const CATEGORY_COLORS: Record<string, string> = {
  input: "#0ea5e9",
  math: "#3b82f6",
  stats: "#8b5cf6",
  time: "#d946ef",
  schedule: "#14b8a6",
  logic: "#10b981",
  text: "#f59e0b",
  event: "#f43f5e",
  action: "#f97316",
  output: "#64748b",
  sub: "#06b6d4",
  note: "#f59e0b",
};

export function formatValue(value: unknown): string {
  if (value === null || value === undefined) return "indisponible";
  if (typeof value === "boolean") return value ? "vrai" : "faux";
  if (typeof value === "number") return String(Math.round(value * 10000) / 10000);
  if (Array.isArray(value)) return `[${value.map(formatValue).join(", ")}]`;
  return String(value);
}

/** Unités de durée, en secondes. */
const DURATIONS: Record<string, number> = { µs: 1e-6, ms: 0.001, s: 1, min: 60, h: 3600, d: 86400, j: 86400, w: 604800 };

export const isDuration = (unit?: string | null): unit is string => !!unit && Object.prototype.hasOwnProperty.call(DURATIONS, unit);

/** 3725 s → « 1 h 02 min 05 s ». */
export function formatDuration(value: number, unit: string) {
  const seconds = Math.abs(value) * DURATIONS[unit];
  const sign = value < 0 && seconds > 0 ? "−" : "";
  const round = (n: number) => String(Math.round(n * 10) / 10).replace(".", ",");
  if (seconds === 0) return `0 ${unit === "j" ? "j" : unit}`;
  if (seconds < 1) return `${sign}${round(seconds * 1000)} ms`;
  if (Math.round(seconds * 10) < 600) return `${sign}${round(seconds)} s`;
  const total = Math.round(seconds);
  const parts = [
    [Math.floor(total / 86400), "j"],
    [Math.floor(total / 3600) % 24, "h"],
    [Math.floor(total / 60) % 60, "min"],
    [total % 60, "s"],
  ] as const;
  const first = parts.findIndex(([n]) => n > 0);
  // Au-delà d'un jour, les secondes n'apportent plus rien.
  let kept = parts.slice(first, first === 0 ? 3 : 4);
  while (kept.length > 1 && kept[kept.length - 1][0] === 0) kept = kept.slice(0, -1);
  return sign + kept.map(([n, label], i) => `${i ? String(n).padStart(2, "0") : n} ${label}`).join(" ");
}

/** Valeur suivie de son unité ; les durées sont décomposées. */
export function withUnit(value: unknown, unit?: string | null) {
  const number = typeof value === "number" ? value : typeof value === "string" && value.trim() ? Number(value) : NaN;
  if (!Number.isFinite(number)) return formatValue(value);
  if (isDuration(unit)) return formatDuration(number, unit);
  const text = formatValue(number);
  return unit ? `${text} ${unit}` : text;
}

/** État d'une entité pour les listes : nombres arrondis, avec l'unité. */
export function shortState(state: string, unit?: string) {
  const number = Number(state);
  if (!state.trim() || !Number.isFinite(number)) return state;
  return withUnit(Math.round(number * 100) / 100, unit);
}

export function downloadJson(name: string, data: unknown) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: `${name}.json` });
  link.click();
  URL.revokeObjectURL(url);
}

/** « à l'instant », « il y a 5 min », puis la date. */
export function ago(seconds: number, now = Date.now() / 1000) {
  const age = Math.max(0, now - seconds);
  if (age < 60) return "à l'instant";
  if (age < 3600) return `il y a ${Math.floor(age / 60)} min`;
  if (age < 86400) return `il y a ${Math.floor(age / 3600)} h`;
  return new Date(seconds * 1000).toLocaleDateString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}

export const clockTime = (seconds: number) =>
  new Date(seconds * 1000).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
