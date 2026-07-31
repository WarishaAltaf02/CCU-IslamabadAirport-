"use client";

import {
  BaseEdge,
  EdgeLabelRenderer,
  EdgeProps,
  useReactFlow,
  getSmoothStepPath,
} from "@xyflow/react";
import { X } from "lucide-react";

// Cyan smooth-step link with a hover-to-delete control at its midpoint.
const CustomEdge = (props: EdgeProps) => {
  const { setEdges } = useReactFlow();
  const {
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    markerEnd,
    style = {},
    id,
    selected,
  } = props;

  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
  });

  const edgeColor = selected ? "#00E5FF" : "#00E5FF88";

  return (
    <>
      <BaseEdge path={edgePath} markerEnd={markerEnd} style={{ stroke: edgeColor, strokeWidth: 1.5, ...style }} />
      <EdgeLabelRenderer>
        <div
          style={{
            position: "absolute",
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            pointerEvents: "all",
          }}
          className="nodrag nopan"
        >
          <button
            className="flex items-center justify-center rounded-full bg-card border border-border text-tactical-red hover:bg-tactical-red/15 transition-colors"
            style={{ width: 16, height: 16 }}
            onClick={() => setEdges((prev) => prev.filter((e) => e.id !== id))}
            aria-label="Delete link"
          >
            <X size={10} />
          </button>
        </div>
      </EdgeLabelRenderer>
    </>
  );
};

export default CustomEdge;
