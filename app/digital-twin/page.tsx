"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function DigitalTwinPage() {
  return (
    <main className="fixed inset-0 flex flex-col bg-background">
      <header className="flex h-9 shrink-0 items-center gap-3 border-b border-border/60 bg-card/80 px-3 backdrop-blur-sm">
        <Link
          href="/dashboard"
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-tactical-cyan/40 bg-tactical-cyan/10 hover:bg-tactical-cyan/20 font-mono text-[10px] font-bold tracking-wider uppercase text-tactical-cyan transition-colors"
        >
          <ArrowLeft className="h-3 w-3" />
          Command Center
        </Link>
        <span className="font-mono text-[10px] text-muted-foreground tracking-[0.2em] uppercase">
          PTB Level 3 — 3D Digital Twin
        </span>
      </header>

      <iframe
        src="/twin/index.html"
        title="IIAP PTB Level 3 — 3D Digital Twin"
        className="flex-1 w-full border-0"
        allow="fullscreen"
      />
    </main>
  );
}
