/* Glisser une entité HANode depuis la liste vers le canevas d'un graphe. */
import { type PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from "react";

export const DROP_ENTITY = "hanode:drop-entity";
export interface DropEntity {
  entityId: string;
  x: number;
  y: number;
}

const THRESHOLD = 5;

export function useEntityDrag() {
  const [ghost, setGhost] = useState<{ label: string; x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const cleanup = useRef<() => void>();
  useEffect(() => () => cleanup.current?.(), []);

  const start = (entityId: string, label: string, down: ReactPointerEvent) => {
    if (down.button !== 0) return;
    cleanup.current?.();
    dragged.current = false;
    const move = (event: PointerEvent) => {
      if (!dragged.current && Math.hypot(event.clientX - down.clientX, event.clientY - down.clientY) < THRESHOLD) return;
      dragged.current = true;
      setGhost({ label, x: event.clientX, y: event.clientY });
    };
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", stop);
      setGhost(null);
    };
    const up = (event: PointerEvent) => {
      stop();
      if (dragged.current) {
        window.dispatchEvent(new CustomEvent<DropEntity>(DROP_ENTITY, { detail: { entityId, x: event.clientX, y: event.clientY } }));
      }
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", stop);
    cleanup.current = stop;
  };

  /** Le clic qui suit un glisser ne doit pas changer d'entité. */
  const wasDragged = () => dragged.current;

  return { ghost, start, wasDragged };
}
