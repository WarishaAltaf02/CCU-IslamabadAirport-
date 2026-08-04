"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";

// Small reusable rows for node config cards, all tactical-styled.

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[9px] tracking-[0.15em] text-muted-foreground uppercase">{children}</p>
  );
}

export function CheckRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <Checkbox
        checked={checked}
        onCheckedChange={(v) => onChange(!!v)}
        className="data-[state=checked]:bg-tactical-cyan data-[state=checked]:border-tactical-cyan data-[state=checked]:text-black"
      />
      <span className="font-mono text-[11px] text-foreground/90">{label}</span>
    </label>
  );
}

export function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="font-mono text-[11px] text-foreground/90">{label}</span>
      <Switch
        checked={checked}
        onCheckedChange={onChange}
        className="data-[state=checked]:bg-tactical-cyan"
      />
    </div>
  );
}

// Preview helpers ───────────────────────────────────────────────────────────

export function PreviewCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-lg border border-border/60 bg-card/60 p-2.5 ${className}`}>{children}</div>
  );
}
