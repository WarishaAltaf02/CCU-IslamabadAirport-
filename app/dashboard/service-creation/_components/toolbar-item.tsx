"use client";

import type { LucideIcon } from "lucide-react";

interface ToolbarItemProps {
  label: string;
  icon: LucideIcon;
  onDragStart: (event: React.DragEvent<HTMLDivElement>) => void;
}

const ToolbarItem = ({ label, icon: Icon, onDragStart }: ToolbarItemProps) => {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      className="flex cursor-grab items-center gap-2 rounded-md px-2 py-1.5 text-muted-foreground transition-colors hover:bg-tactical-cyan/10 hover:text-tactical-cyan active:cursor-grabbing"
    >
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span className="font-mono text-[11px] tracking-wide text-foreground/90">{label}</span>
    </div>
  );
};

export default ToolbarItem;
