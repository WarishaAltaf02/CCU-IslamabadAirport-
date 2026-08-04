"use client";

import { Position } from "@xyflow/react";
import CustomHandle from "./custom-handle";
import { Button } from "@/components/ui/button";
import type { LucideIcon } from "lucide-react";

interface WrapperProps {
  selected: boolean;
  title: string;
  description?: string;
  icon: LucideIcon;
  onPreviewClick?: () => void;
  children: React.ReactNode;
}

// Dark tactical config-card shell for a task component. Header (icon + title +
// Preview button), body (the component's settings), and top/bottom link handles.
const NodeWrapper = ({ selected, title, description, icon: Icon, onPreviewClick, children }: WrapperProps) => {
  return (
    <div
      className={`relative flex w-[340px] flex-col rounded-lg border bg-card shadow-xl transition-colors ${
        selected ? "border-tactical-cyan" : "border-border/60"
      }`}
    >
      <div className="flex items-center justify-between gap-2 rounded-t-lg border-b border-border/60 bg-background/40 p-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <Icon className="h-6 w-6 shrink-0 rounded bg-tactical-cyan/15 p-1 text-tactical-cyan" />
          <div className="min-w-0">
            <h1 className="truncate font-mono text-[12px] font-bold text-foreground">{title}</h1>
            <p className="truncate font-mono text-[9px] text-muted-foreground">
              {description ?? "Configure what this task component captures."}
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="xs"
          className="font-mono text-[10px] tracking-wider text-tactical-cyan border-tactical-cyan/40"
          onClick={(e) => {
            e.stopPropagation();
            onPreviewClick?.();
          }}
        >
          Preview
        </Button>
      </div>

      <div className="flex flex-col gap-3 p-3.5">{children}</div>

      <CustomHandle type="target" id="target" position={Position.Top} connectioncount={1} />
      <CustomHandle type="source" id="source" position={Position.Bottom} connectioncount={1} />
    </div>
  );
};

export default NodeWrapper;
