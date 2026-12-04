/* Choix d'un appareil existant de Home Assistant. */
import { useEffect, useState } from "react";
import { callWS } from "../lib";
import { Select } from "../ui";

interface Device {
  id: string;
  name: string | null;
  name_by_user: string | null;
  manufacturer: string | null;
  model: string | null;
  disabled_by: string | null;
}

export function DeviceSelect({ value, onChange }: { value: string | null | undefined; onChange: (value: string) => void }) {
  const [devices, setDevices] = useState<Device[] | null>(null);
  useEffect(() => {
    callWS<Device[]>({ type: "config/device_registry/list" })
      .then(setDevices)
      .catch(() => setDevices([]));
  }, []);

  const label = (d: Device) => {
    const name = d.name_by_user || d.name || d.model || "Appareil sans nom";
    return d.manufacturer ? `${name} · ${d.manufacturer}` : name;
  };
  const options = (devices ?? [])
    .filter((d) => !d.disabled_by || d.id === value)
    .map((d) => ({ value: d.id, label: label(d) }))
    .sort((a, b) => a.label.localeCompare(b.label));
  // Un appareil supprimé depuis reste affiché, pour ne pas changer le réglage en silence.
  if (value && devices && !options.some((o) => o.value === value)) options.unshift({ value, label: "Appareil introuvable" });

  return <Select value={value ?? ""} onChange={onChange} options={[{ value: "", label: "Aucun" }, ...options]} placeholder="Chargement…" />;
}
