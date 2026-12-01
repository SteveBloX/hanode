/* Note libre posée sur le canevas, redimensionnable. */
import { type NodeProps, NodeResizer, useReactFlow } from "@xyflow/react";
import { Copy, StickyNote, X } from "lucide-react";
import { memo, useContext } from "react";
import { cn } from "../lib";
import { BareTextarea, Button } from "../ui";
import { EditorContext, type HNode } from "./FlowNode";

export const COMMENT_SIZE = { width: 260, height: 140 };

function CommentNodeComponent({ id, data, selected }: NodeProps<HNode>) {
  const { duplicate } = useContext(EditorContext);
  const { updateNodeData, deleteElements } = useReactFlow();

  return (
    <div
      className={cn(
        "group flex h-full w-full flex-col rounded-lg border border-amber-500/50 bg-amber-500/10 text-foreground shadow-sm",
        selected && "border-amber-500 ring-2 ring-amber-500/30",
      )}
    >
      <NodeResizer isVisible={selected} minWidth={160} minHeight={80} color="#f59e0b" />
      <div className="flex h-7 shrink-0 items-center gap-1.5 pl-2 pr-1 text-[11px] font-medium text-muted-foreground">
        <StickyNote className="size-3.5 text-amber-500" />
        <span className="flex-1">Commentaire</span>
        <span className={cn("flex opacity-0 transition-opacity group-hover:opacity-100", selected && "opacity-100")}>
          <Button variant="ghost" size="icon-sm" className="nodrag size-6" title="Dupliquer" onClick={() => duplicate(id)}>
            <Copy />
          </Button>
          <Button variant="ghost" size="icon-sm" className="nodrag size-6" title="Supprimer" onClick={() => deleteElements({ nodes: [{ id }] })}>
            <X />
          </Button>
        </span>
      </div>
      <BareTextarea
        aria-label="Texte du commentaire"
        className="nodrag nowheel min-h-0 flex-1 resize-none bg-transparent px-2 pb-2 text-sm outline-none placeholder:text-muted-foreground"
        placeholder="Écrire un commentaire…"
        value={data.config.text ?? ""}
        onChange={(event) => updateNodeData(id, { config: { ...data.config, text: event.target.value } })}
      />
    </div>
  );
}

export const CommentNode = memo(CommentNodeComponent);
