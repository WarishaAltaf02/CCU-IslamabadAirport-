"use client";

import { MapPin, Navigation, LocateFixed } from "lucide-react";
import { Input } from "@/components/ui/input";
import NodeWrapper from "../node-wrapper";
import PreviewWrapper from "../preview-wrapper";
import { usePreviewToggle, useNodeField } from "../node-utils";
import { SectionLabel, ToggleRow, PreviewCard } from "./fields";

export const LOCATION_DEFAULT = {
  title: "Go to Location",
  type: "location_node",
  destination: "Inspection Zone",
  showDirections: true,
  geoFence: true,
  gpsTrail: true,
  arrivalTime: true,
};

export function LocationNode({ id, data, selected }: any) {
  const setField = useNodeField(id);
  const onPreview = usePreviewToggle(id, "location_preview", data);
  return (
    <NodeWrapper
      selected={selected}
      title="Go to Location"
      description="Guide the worker to a destination and confirm arrival."
      icon={MapPin}
      onPreviewClick={onPreview}
    >
      <div className="flex flex-col gap-1.5">
        <SectionLabel>Destination</SectionLabel>
        <Input
          value={data.destination ?? ""}
          onChange={(e) => setField("destination", e.target.value)}
          placeholder="e.g. Inspection Zone"
          className="font-mono text-xs"
        />
      </div>
      <div className="flex flex-col gap-2">
        <ToggleRow label="Show map & directions" checked={!!data.showDirections} onChange={(v) => setField("showDirections", v)} />
        <ToggleRow label="Geo-fence arrival confirmation" checked={!!data.geoFence} onChange={(v) => setField("geoFence", v)} />
        <ToggleRow label="Capture GPS trail" checked={!!data.gpsTrail} onChange={(v) => setField("gpsTrail", v)} />
        <ToggleRow label="Record arrival time" checked={!!data.arrivalTime} onChange={(v) => setField("arrivalTime", v)} />
      </div>
    </NodeWrapper>
  );
}

export function LocationPreview({ data, selected }: any) {
  const captured = [];
  if (data.gpsTrail) captured.push("GPS trail");
  if (data.arrivalTime) captured.push("Arrival time");
  return (
    <PreviewWrapper selected={selected} screenTitle="Go to Location" dataCaptured={captured} okText="Confirm Arrival">
      <div className="flex flex-col gap-2.5">
        {/* faux map */}
        <div className="relative h-32 overflow-hidden rounded-lg border border-border/60 bg-[linear-gradient(0deg,rgba(0,229,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.06)_1px,transparent_1px)] bg-[size:16px_16px]">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <MapPin className="h-6 w-6 text-tactical-cyan drop-shadow" />
          </div>
          {data.showDirections && (
            <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
              <path d="M20,110 L70,110 L70,60 L124,60" stroke="#00E5FF" strokeWidth="2" fill="none" strokeDasharray="4 3" />
            </svg>
          )}
        </div>
        <PreviewCard>
          <p className="font-mono text-[8px] tracking-wider text-muted-foreground uppercase">Destination</p>
          <p className="font-mono text-[12px] font-bold text-foreground">{data.destination || "Inspection Zone"}</p>
          <p className="mt-1 font-mono text-[9px] text-muted-foreground">1.1 km • ~4 min</p>
        </PreviewCard>
        {data.geoFence && (
          <PreviewCard className="flex items-center gap-2">
            <LocateFixed className="h-4 w-4 text-tactical-cyan" />
            <span className="font-mono text-[9px] text-foreground/80">Arrival auto-confirmed inside geo-fence</span>
          </PreviewCard>
        )}
        <div className="flex items-center gap-1.5">
          <Navigation className="h-3 w-3 text-tactical-cyan" />
          <span className="font-mono text-[9px] text-muted-foreground">Turn-by-turn navigation active</span>
        </div>
      </div>
    </PreviewWrapper>
  );
}
