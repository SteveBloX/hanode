import { clsx, type ClassValue } from "clsx";
import {
  Activity,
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
import type { Hass, Platform, PortType } from "./types";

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
  logic: "#10b981",
  text: "#f59e0b",
  event: "#f43f5e",
  action: "#f97316",
  output: "#64748b",
};

export function formatValue(value: unknown): string {
  if (value === null || value === undefined) return "indisponible";
  if (typeof value === "boolean") return value ? "vrai" : "faux";
  if (typeof value === "number") return String(Math.round(value * 10000) / 10000);
  if (Array.isArray(value)) return `[${value.map(formatValue).join(", ")}]`;
  return String(value);
}

/** État d'une entité pour les listes : nombres arrondis, avec l'unité. */
export function shortState(state: string, unit?: string) {
  const number = Number(state);
  const text = state.trim() && Number.isFinite(number) ? String(Math.round(number * 100) / 100) : state;
  return unit ? `${text} ${unit}` : text;
}

export function downloadJson(name: string, data: unknown) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: `${name}.json` });
  link.click();
  URL.revokeObjectURL(url);
}
