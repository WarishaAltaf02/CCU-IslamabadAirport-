"use client";

import { useState } from "react";
import { useReactFlow } from "@xyflow/react";
import ToolbarItem from "./toolbar-item";
import { TASK_GROUPS } from "./nodes";

// Right-hand rail of task-component categories. Hovering a category reveals its
// draggable components, which drop onto the canvas as config nodes.
const Toolbar = () => {
  const { getNodes } = useReactFlow();
  const [open, setOpen] = useState<number | null>(null);

  const onDragStart = (event: React.DragEvent<HTMLDivElement>, nodeType: string, data: Record<string, unknown>) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.setData(
      "data",
      JSON.stringify({ ...data, name: `Block ${getNodes().length}` })
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      className="flex flex-col gap-1 rounded-lg border border-border/60 bg-card/95 p-1.5 shadow-xl backdrop-blur"
      onMouseLeave={() => setOpen(null)}
    >
      {TASK_GROUPS.map((group, i) => (
        <div key={group.label} className="relative" onMouseEnter={() => setOpen(i)}>
          <button className="flex w-[74px] flex-col items-center gap-1 rounded-md p-2 text-center transition-colors hover:bg-tactical-cyan/10">
            <group.icon className="h-5 w-5 text-tactical-cyan" />
            <span className="font-mono text-[8px] leading-tight tracking-wide text-muted-foreground">{group.label}</span>
          </button>

          {open === i && (
            <div className="absolute right-full top-0 z-50 mr-2 w-[188px] rounded-lg border border-border/60 bg-card p-1.5 shadow-2xl">
              <p className="px-2 py-1 font-mono text-[8px] tracking-[0.18em] text-muted-foreground uppercase">
                {group.label}
              </p>
              {group.children.map((c) => (
                <ToolbarItem
                  key={c.nodeType}
                  label={c.label}
                  icon={c.icon}
                  onDragStart={(e) => onDragStart(e, c.nodeType, c.default)}
                />
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Toolbar;
