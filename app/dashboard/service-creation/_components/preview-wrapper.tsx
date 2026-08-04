"use client";

import { BatteryFull, Signal, Smartphone, Wifi } from "lucide-react";

interface PreviewWrapperProps {
  selected: boolean;
  screenTitle: string;
  /** FSD "Data Captured" chips shown at the foot of the screen. */
  dataCaptured?: string[];
  okText?: string;
  backText?: string;
  children: React.ReactNode;
}

// A phone mock that renders one field-worker app screen. The mobile UI is
// styled dark to stay cohesive with the tactical dashboard.
const PreviewWrapper = ({
  selected,
  screenTitle,
  dataCaptured = [],
  okText = "Next",
  backText = "Back",
  children,
}: PreviewWrapperProps) => {
  return (
    <div
      className={`flex w-[300px] flex-col rounded-lg border bg-card shadow-xl transition-colors ${
        selected ? "border-tactical-cyan" : "border-border/60"
      }`}
    >
      {/* card header */}
      <div className="flex items-center gap-2 rounded-t-lg border-b border-border/60 bg-background/40 p-2.5">
        <Smartphone className="h-6 w-6 rounded bg-tactical-cyan/15 p-1 text-tactical-cyan" />
        <h1 className="font-mono text-[12px] font-bold text-foreground">Mobile Preview</h1>
      </div>

      {/* phone frame */}
      <div className="p-3">
        <div className="mx-auto flex h-[560px] w-[248px] flex-col overflow-hidden rounded-[26px] border-[3px] border-border bg-background">
          {/* status bar */}
          <div className="flex items-center justify-between px-4 pt-2 pb-1">
            <span className="font-mono text-[9px] font-semibold text-foreground">9:41</span>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Signal className="h-2.5 w-2.5" />
              <Wifi className="h-2.5 w-2.5" />
              <BatteryFull className="h-2.5 w-2.5" />
            </div>
          </div>

          {/* app top bar */}
          <div className="border-b border-border/50 px-3 pb-2">
            <p className="font-mono text-[8px] tracking-[0.2em] text-tactical-cyan uppercase">CCU Field Worker</p>
            <h2 className="font-mono text-[13px] font-bold text-foreground">{screenTitle}</h2>
          </div>

          {/* screen body */}
          <div
            className="flex-1 overflow-y-auto p-3"
            onWheelCapture={(e) => e.stopPropagation()}
          >
            {children}
          </div>

          {/* data-captured chips */}
          {dataCaptured.length > 0 && (
            <div className="flex flex-wrap gap-1 border-t border-border/50 px-3 py-2">
              {dataCaptured.map((d) => (
                <span
                  key={d}
                  className="rounded border border-tactical-cyan/30 bg-tactical-cyan/10 px-1.5 py-0.5 font-mono text-[7px] tracking-wider text-tactical-cyan uppercase"
                >
                  {d}
                </span>
              ))}
            </div>
          )}

          {/* nav buttons */}
          <div className="flex items-center gap-2 border-t border-border/50 p-2.5">
            <button className="flex-1 rounded-md border border-border/60 py-2 font-mono text-[10px] font-bold text-muted-foreground">
              {backText}
            </button>
            <button className="flex-1 rounded-md bg-tactical-cyan py-2 font-mono text-[10px] font-bold text-black">
              {okText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewWrapper;
