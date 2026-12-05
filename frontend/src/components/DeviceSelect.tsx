/* Choix d'un appareil existant de Home Assistant, et d'une catégorie, avec recherche. */
import { ChevronsUpDown } from "lucide-react";
import { useEffect, useState } from "react";
import { callWS } from "../lib";
import { Button } from "../ui";
import { Picker, triggerClass } from "./pickers";

interface Device {
  id: string;
  name: string | null;
  name_by_user: string | null;
  manufacturer: string | null;
  model: string | null;
  disabled_by: string | null;
}

const nameOf = (d: Device) => d.name_by_user || d.name || d.model || "Appareil sans nom";

export function DeviceSelect({ value, onChange }: { value: string | null | undefined; onChange: (value: string) => void }) {
  const [devices, setDevices] = useState<Device[] | null>(null);
  useEffect(() => {
    callWS<Device[]>({ type: "config/device_registry/list" })
      .then(setDevices)
      .catch(() => setDevices([]));
  }, []);
  const byId = new Map((devices ?? []).map((d) => [d.id, d]));
  const current = value ? byId.get(value) : undefined;

  return (
    <Picker
      placeholder="Rechercher un appareil…"
      items={() => [
        "",
        ...(devices ?? [])
          .filter((d) => !d.disabled_by || d.id === value)
          .sort((a, b) => nameOf(a).localeCompare(nameOf(b)))
          .map((d) => d.id),
      ]}
      text={(id) => {
        const d = byId.get(id);
        return d ? `${nameOf(d)} ${d.manufacturer ?? ""} ${d.model ?? ""}` : "aucun";
      }}
      isSelected={(id) => id === (value ?? "")}
      onPick={onChange}
      render={(id) => {
        const d = byId.get(id);
        if (!d) return <span className="text-muted-foreground">Aucun</span>;
        return (
          <span className="flex min-w-0 flex-col">
            <span className="truncate">{nameOf(d)}</span>
            {(d.manufacturer || d.model) && (
              <span className="truncate text-xs text-muted-foreground">{[d.manufacturer, d.model].filter(Boolean).join(" · ")}</span>
            )}
          </span>
        );
      }}
      trigger={
        <Button variant="outline" className={triggerClass}>
          <span className={current || !value ? "truncate" : "truncate text-destructive"}>
            {!value ? <span className="text-muted-foreground">Aucun</span> : current ? nameOf(current) : devices ? "Appareil introuvable" : "Chargement…"}
          </span>
          <ChevronsUpDown className="opacity-50" />
        </Button>
      }
    />
  );
}

/** Catégorie de rangement : une existante, ou une nouvelle en la tapant. */
export function FolderSelect({
  value,
  folders,
  onChange,
}: {
  value: string | null | undefined;
  folders: string[];
  onChange: (value: string) => void;
}) {
  return (
    <Picker
      allowCustom
      placeholder="Chercher ou créer une catégorie…"
      items={() => ["", ...folders]}
      text={(folder) => folder || "aucune"}
      isSelected={(folder) => folder === (value ?? "")}
      onPick={onChange}
      render={(folder) => (folder ? <span className="truncate">{folder}</span> : <span className="text-muted-foreground">Aucune</span>)}
      trigger={
        <Button variant="outline" className={triggerClass}>
          {value ? <span className="truncate">{value}</span> : <span className="text-muted-foreground">Aucune</span>}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      }
    />
  );
}