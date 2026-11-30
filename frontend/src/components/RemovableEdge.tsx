/* Fil avec une croix au survol ou à la sélection. */
import { BaseEdge, EdgeLabelRenderer, type EdgeProps, getBezierPath, useReactFlow } from "@xyflow/react";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function RemovableEdge(props: EdgeProps) {
  const [path, x, y] = getBezierPath(props);
  const { deleteElements } = useReactFlow();
  const [hover, setHover] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  const enter = () => {
    clearTimeout(timer.current);
    setHover(true);
  };
  // Un délai laisse le temps d'aller du fil jusqu'à la croix.
  const leave = () => {
    timer.current = setTimeout(() => setHover(false), 400);
  };

  return (
    <>
      <g onMouseEnter={enter} onMouseLeave={leave}>
        <BaseEdge
          id={props.id}
          path={path}
          interactionWidth={24}
          style={{ ...props.style, ...((hover || props.selected) && { strokeWidth: 3.5 }) }}
        />
      </g>
      {(hover || props.selected) && (
        <EdgeLabelRenderer>
          <button
            type="button"
            title="Supprimer le fil"
            aria-label="Supprimer le fil"
            className="nodrag nopan pointer-events-auto absolute flex size-6 items-center justify-center rounded-full border bg-card text-foreground shadow-md hover:border-destructive hover:bg-destructive hover:text-destructive-foreground"
            style={{ transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`, zIndex: 1001 }}
            onMouseEnter={enter}
            onMouseLeave={leave}
            onClick={() => deleteElements({ edges: [{ id: props.id }] })}
          >
            <X className="size-3.5" />
          </button>
        </EdgeLabelRenderer>
      )}
    </>
  );
}
