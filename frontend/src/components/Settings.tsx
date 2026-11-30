import { PLATFORMS } from "../lib";
import type { Flow, FlowOptions, Info } from "../types";
import { Button, Dialog, Field, Input, NumberInput, Select, Textarea } from "../ui";

const UNITS = ["W", "kW", "Wh", "kWh", "V", "A", "°C", "°F", "%", "lx", "ppm", "hPa", "m", "km", "km/h", "L", "m³", "€", "ms", "s", "min", "h", "d"];

export function Settings({
  open,
  onClose,
  flow,
  info,
  onChange,
}: {
  open: boolean;
  onClose: () => void;
  flow: Flow;
  info: Info;
  onChange: (patch: Partial<Flow>) => void;
}) {
  const { platform, options } = flow;
  const set = (patch: FlowOptions) => onChange({ options: { ...options, ...patch } });
  const classes = info.device_classes[platform];
  const choices = (values: string[]) => [{ value: "", label: "Aucune" }, ...values.map((v) => ({ value: v, label: v }))];
  const hasUnit = platform === "sensor" || platform === "number";

  return (
    <Dialog
      side
      open={open}
      onOpenChange={(value) => !value && onClose()}
      title="Réglages de l'entité"
      description={`${PLATFORMS[platform].label} · enregistrez pour appliquer.`}
    >
      <Field label="Nom">
        <Input value={flow.name} onChange={(event) => onChange({ name: event.target.value })} />
      </Field>
      <Field label="Icône" help="Nom Material Design, ex. mdi:flash">
        <Input value={options.icon ?? ""} placeholder="mdi:…" onChange={(event) => set({ icon: event.target.value })} />
      </Field>
      {classes && (
        <Field label="Classe d'appareil">
          <Select value={options.device_class ?? ""} onChange={(v) => set({ device_class: v || null })} options={choices(classes)} />
        </Field>
      )}
      {hasUnit && (
        <Field label="Unité">
          <Input list="hanode-units" value={options.unit_of_measurement ?? ""} onChange={(e) => set({ unit_of_measurement: e.target.value })} />
          <datalist id="hanode-units">
            {UNITS.map((unit) => (
              <option key={unit} value={unit} />
            ))}
          </datalist>
        </Field>
      )}
      {platform === "sensor" && (
        <>
          <Field label="Classe d'état" help="« measurement » ou « total » activent les statistiques long terme.">
            <Select value={options.state_class ?? ""} onChange={(v) => set({ state_class: v || null })} options={choices(info.state_classes)} />
          </Field>
          <Field label="Décimales affichées">
            <NumberInput value={options.precision} onChange={(v) => set({ precision: v === null ? null : Math.max(0, Math.min(10, Math.round(v))) })} />
          </Field>
        </>
      )}
      {platform === "number" && (
        <>
          <div className="grid grid-cols-3 gap-2">
            <Field label="Minimum">
              <NumberInput value={options.min} placeholder="0" onChange={(min) => set({ min })} />
            </Field>
            <Field label="Maximum">
              <NumberInput value={options.max} placeholder="100" onChange={(max) => set({ max })} />
            </Field>
            <Field label="Pas">
              <NumberInput value={options.step} placeholder="1" onChange={(step) => set({ step })} />
            </Field>
          </div>
          <Field label="Affichage">
            <Select
              value={options.mode ?? "auto"}
              onChange={(mode) => set({ mode })}
              options={[
                { value: "auto", label: "Automatique" },
                { value: "box", label: "Champ de saisie" },
                { value: "slider", label: "Curseur" },
              ]}
            />
          </Field>
        </>
      )}
      {platform === "select" && (
        <Field label="Options" help="Une option par ligne.">
          <Textarea
            className="min-h-32"
            value={(options.options ?? []).join("\n")}
            onChange={(event) => set({ options: event.target.value.split("\n") })}
          />
        </Field>
      )}
      {platform === "text" && (
        <div className="grid grid-cols-2 gap-2">
          <Field label="Longueur min.">
            <NumberInput value={options.min_length} placeholder="0" onChange={(v) => set({ min_length: v })} />
          </Field>
          <Field label="Longueur max.">
            <NumberInput value={options.max_length} placeholder="255" onChange={(v) => set({ max_length: v })} />
          </Field>
        </div>
      )}
      <Field label="Intervalle de recalcul (s)" help="Pour les nœuds liés au temps (intégrale, fenêtre glissante…).">
        <NumberInput value={options.update_interval} placeholder="10" onChange={(v) => set({ update_interval: v })} />
      </Field>
      <Button className="mt-auto" onClick={onClose}>
        Fermer
      </Button>
    </Dialog>
  );
}
