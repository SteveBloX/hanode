/* Choix d'une unité dans une liste, avec une option « Personnalisée ». */
import { useState } from "react";
import { cn } from "../lib";
import { Input, Select } from "../ui";

export const UNITS = ["W", "kW", "Wh", "kWh", "V", "A", "°C", "°F", "%", "lx", "ppm", "hPa", "m", "km", "km/h", "L", "m³", "€", "ms", "s", "min", "h", "d"];

const CUSTOM = "__custom";

export function UnitSelect({
  value,
  onChange,
  compact,
}: {
  value: string | null | undefined;
  onChange: (value: string) => void;
  /** Version réduite, pour l'intérieur d'un nœud. */
  compact?: boolean;
}) {
  const current = value ?? "";
  const [custom, setCustom] = useState(current !== "" && !UNITS.includes(current));
  // Le champ libre ne prend le focus que si on vient de choisir « Personnalisée ».
  const [picked, setPicked] = useState(false);
  return (
    <div className="flex flex-col gap-1.5">
      <Select
        className={cn(compact && "nodrag h-8 text-xs")}
        value={custom ? CUSTOM : current}
        onChange={(next) => {
          setCustom(next === CUSTOM);
          setPicked(next === CUSTOM);
          if (next !== CUSTOM) onChange(next);
        }}
        options={[
          { value: "", label: "Aucune" },
          ...UNITS.map((unit) => ({ value: unit, label: unit })),
          { value: CUSTOM, label: "Personnalisée…" },
        ]}
      />
      {custom && (
        <Input
          autoFocus={picked}
          className={cn(compact && "nodrag h-7 px-2 text-xs")}
          placeholder="Unité personnalisée"
          value={current}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </div>
  );
}
