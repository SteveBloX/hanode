/* Journal d'une automatisation : les dernières exécutions et ce qu'elles ont fait. */
import { CircleAlert, CircleCheck, CircleSlash, Loader, type LucideIcon, RotateCcw, Square } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { ago, callWS, clockTime, cn, errorText } from "../lib";
import type { JournalEntry } from "../types";
import { Button, Dialog } from "../ui";

const STATUS: Record<JournalEntry["status"], { label: string; icon: LucideIcon; color: string; spin?: boolean }> = {
  running: { label: "En cours", icon: Loader, color: "text-sky-500", spin: true },
  ok: { label: "Terminée", icon: CircleCheck, color: "text-emerald-500" },
  error: { label: "Échec", icon: CircleAlert, color: "text-destructive" },
  skipped: { label: "Ignorée", icon: CircleSlash, color: "text-muted-foreground" },
  interrupted: { label: "Interrompue", icon: Square, color: "text-amber-500" },
};

export function Journal({ open, onClose, automationId, name }: { open: boolean; onClose: () => void; automationId?: string; name: string }) {
  const [entries, setEntries] = useState<JournalEntry[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!automationId) return;
    try {
      setEntries(await callWS<JournalEntry[]>({ type: "hanode/automations/journal", automation_id: automationId }));
      setError(null);
    } catch (failure) {
      setError(errorText(failure));
    }
  }, [automationId]);

  // Se rafraîchit tant que la fenêtre est ouverte : une exécution peut durer.
  useEffect(() => {
    if (!open) return;
    load();
    const timer = setInterval(load, 3000);
    return () => clearInterval(timer);
  }, [open, load]);

  return (
    <Dialog side open={open} onOpenChange={(value) => !value && onClose()} title="Journal" description={`${name} · les 20 dernières exécutions, perdues au redémarrage.`}>
      <div className="flex flex-col gap-2">
        {error && <p className="text-sm text-destructive">{error}</p>}
        {entries && !entries.length && (
          <p className="rounded-md border border-dashed p-4 text-center text-sm text-muted-foreground">
            Aucune exécution pour l'instant. Le bouton ▶ d'un déclencheur permet d'en lancer une pour tester.
          </p>
        )}
        {entries?.map((entry, index) => {
          const { label, icon: Icon, color, spin } = STATUS[entry.status];
          return (
            <div key={`${entry.t}-${index}`} className="flex flex-col gap-1.5 rounded-md border p-3">
              <div className="flex items-start gap-2">
                <Icon className={cn("mt-0.5 size-4 shrink-0", color, spin && "animate-spin")} />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium">{entry.trigger}</div>
                  <div className="text-xs text-muted-foreground" title={clockTime(entry.t)}>
                    {label} · {ago(entry.t)} · {clockTime(entry.t)}
                  </div>
                </div>
              </div>
              {entry.steps.length > 0 && (
                <ol className="ml-6 list-decimal text-xs text-muted-foreground">
                  {entry.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              )}
              {entry.steps.length === 0 && entry.status === "ok" && (
                <p className="ml-6 text-xs text-muted-foreground">Aucune action n'est reliée à ce déclencheur.</p>
              )}
              {entry.error && <p className="ml-6 text-xs text-destructive">{entry.error}</p>}
            </div>
          );
        })}
        <Button variant="outline" size="sm" className="self-start" onClick={load}>
          <RotateCcw /> Actualiser
        </Button>
      </div>
    </Dialog>
  );
}
