"use client";

import { Position } from "@xyflow/react";
import CustomHandle from "./custom-handle";
import { CirclePlay } from "lucide-react";

const StartNode = ({ selected }: any) => {
  return (
    <div
      className={`relative flex items-center gap-2 rounded-lg border bg-card px-3 py-1.5 text-xs font-mono font-bold text-foreground shadow-lg transition-colors ${
        selected ? "border-tactical-cyan" : "border-border/60"
      }`}
    >
      <CirclePlay className="h-5 w-5 rounded bg-tactical-cyan/15 p-0.5 text-tactical-cyan" />
      <span className="tracking-wider uppercase">Start</span>
      <CustomHandle type="source" id="source" position={Position.Bottom} connectioncount={1} />
    </div>
  );
};

export default StartNode;
