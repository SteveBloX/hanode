import { kindMeta } from "../lib";
import { DeviceSelect, FolderSelect } from "./DeviceSelect";
import { UnitSelect } from "./UnitSelect";
import type { AutomationMode, Flow, FlowOptions, Info } from "../types";
import { Button, Dialog, Field, Input, NumberInput, Select, Textarea } from "../ui";

const MODES: { value: AutomationMode; label: string; help: string }[] = [
  { value: "single", label: "Une seule exécution à la fois", help: "Un déclenchement qui arrive pendant une exécution est ignoré." },
  { value: "restart", label: "Relancer", help: "Un nouveau déclenchement interrompt l'exécution en cours et repart de zéro." },
  { value: "parallel", label: "En parallèle", help: "Les exécutions se chevauchent sans s'attendre." },
];


export function Settings({
  open,
  onClose,
  flow,
  info,
  folders,
  onChange,
}: {
  open: boolean;
  onClose: () => void;
  flow: Flow;
  info: Info;
  /** Catégories déjà utilisées, pour les proposer. */
  folders: string[];
  onChange: (patch: Partial<Flow>) => void;
}) {
  const { platform, options } = flow;
  const automation = platform === "automation";
  const mode = MODES.find((m) => m.value === (flow.mode ?? "single"))!;
  const set = (patch: FlowOptions) => onChange({ options: { ...options, ...patch } });
  const classes = info.device_classes[platform];
  const choices = (values: string[]) => [{ value: "", label: "Aucune" }, ...values.map((v) => ({ value: v, label: v }))];
  const hasUnit = platform === "sensor" || platform === "number";

  return (
    <Dialog
      side
      open={open}
      onOpenChange={(value) => !value && onClose()}
      title={automation ? "Réglages de l'automatisation" : "Réglages de l'entité"}
      description={`${kindMeta(platform).label} · enregistrez pour appliquer.`}
    >
      <Field label="Nom">
        <Input value={flow.name} onChange={(event) => onChange({ name: event.target.value })} />
      </Field>
      <Field label="Catégorie" help="Range la liste à gauche. Tapez un nom pour en créer une.">
        <FolderSelect value={flow.folder} folders={folders} onChange={(folder) => onChange({ folder: folder || null })} />
      </Field>
      {automation && (
        <Field label="Si elle se déclenche pendant qu'elle s'exécute" help={mode.help}>
          <Select value={mode.value} onChange={(value) => onChange({ mode: value as AutomationMode })} options={MODES} />
        </Field>
      )}
      {!automation && (
        <Field label="Icône" help="Nom Material Design, ex. mdi:flash">
          <Input value={options.icon ?? ""} placeholder="mdi:…" onChange={(event) => set({ icon: event.target.value })} />
        </Field>
      )}
      {!automation && (
        <Field label="Appareil" help="Affiche l'entité, et ses sous-entités, sur la page de cet appareil dans Home Assistant.">
          <DeviceSelect value={options.device_id} onChange={(device) => set({ device_id: device || null })} />
        </Field>
      )}
      {classes && (
        <Field label="Classe d'appareil">
          <Select value={options.device_class ?? ""} onChange={(v) => set({ device_class: v || null })} options={choices(classes)} />
        </Field>
      )}
      {hasUnit && (
        <Field label="Unité">
        <UnitSelect value={options.unit_of_measurement} onChange={(unit) => set({ unit_of_measurement: unit })} />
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
      {!automation && (
        <Field label="Intervalle de recalcul (s)" help="Pour les nœuds liés au temps (intégrale, fenêtre glissante…).">
          <NumberInput value={options.update_interval} placeholder="10" onChange={(v) => set({ update_interval: v })} />
        </Field>
      )}
      {!automation && (
        <Field
          label="Écrire l'état au plus toutes les (s)"
          help="Ménage la carte SD : vide, l'état s'écrit à chaque changement visible. Une variation plus petite que les décimales affichées n'est jamais écrite. S'applique aussi aux sous-entités."
        >
          <NumberInput value={options.write_interval} placeholder="0" onChange={(v) => set({ write_interval: v })} />
        </Field>
      )}
      <Button className="mt-auto" onClick={onClose}>
        Fermer
      </Button>
    </Dialog>
  );
}
