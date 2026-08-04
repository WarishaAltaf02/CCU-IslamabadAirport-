"use client";

import { Camera, MapPin, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import NodeWrapper from "../node-wrapper";
import PreviewWrapper from "../preview-wrapper";
import { usePreviewToggle, useNodeField } from "../node-utils";
import { SectionLabel, ToggleRow, PreviewCard } from "./fields";

export const PICTURE_DEFAULT = {
  title: "Take Picture",
  type: "picture_node",
  instruction: "Capture Surface Photo",
  minPhotos: 1,
  allowAnnotation: true,
  timestamp: true,
  gpsTag: true,
  required: true,
};

export function PictureNode({ id, data, selected }: any) {
  const setField = useNodeField(id);
  const onPreview = usePreviewToggle(id, "picture_preview", data);
  return (
    <NodeWrapper
      selected={selected}
      title="Take Picture"
      description="Open the camera and capture photo evidence."
      icon={Camera}
      onPreviewClick={onPreview}
    >
      <div className="flex flex-col gap-1.5">
        <SectionLabel>Instruction</SectionLabel>
        <Input
          value={data.instruction ?? ""}
          onChange={(e) => setField("instruction", e.target.value)}
          placeholder="e.g. Capture Surface Photo"
          className="font-mono text-xs"
        />
      </div>
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] text-foreground/90">Minimum photos</span>
        <Input
          type="number"
          min={1}
          value={data.minPhotos ?? 1}
          onChange={(e) => setField("minPhotos", Math.max(1, Number(e.target.value) || 1))}
          className="h-7 w-16 font-mono text-xs"
        />
      </div>
      <div className="flex flex-col gap-2">
        <ToggleRow label="Allow annotation" checked={!!data.allowAnnotation} onChange={(v) => setField("allowAnnotation", v)} />
        <ToggleRow label="Auto time-stamp" checked={!!data.timestamp} onChange={(v) => setField("timestamp", v)} />
        <ToggleRow label="Auto GPS-tag" checked={!!data.gpsTag} onChange={(v) => setField("gpsTag", v)} />
        <ToggleRow label="Photo required" checked={!!data.required} onChange={(v) => setField("required", v)} />
      </div>
    </NodeWrapper>
  );
}

export function PicturePreview({ data, selected }: any) {
  const captured = ["Image(s)"];
  if (data.timestamp) captured.push("Timestamp");
  if (data.gpsTag) captured.push("GPS");
  const min = Math.max(1, Number(data.minPhotos) || 1);
  return (
    <PreviewWrapper selected={selected} screenTitle="Take Picture" dataCaptured={captured} okText="Use Photo">
      <div className="flex flex-col gap-2.5">
        <p className="font-mono text-[10px] text-foreground/80">{data.instruction || "Capture Surface Photo"}</p>
        {/* viewfinder */}
        <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-lg border border-border/60 bg-black/60">
          <div className="absolute left-2 top-2 h-4 w-4 border-l-2 border-t-2 border-tactical-cyan/70" />
          <div className="absolute right-2 top-2 h-4 w-4 border-r-2 border-t-2 border-tactical-cyan/70" />
          <div className="absolute left-2 bottom-2 h-4 w-4 border-l-2 border-b-2 border-tactical-cyan/70" />
          <div className="absolute right-2 bottom-2 h-4 w-4 border-r-2 border-b-2 border-tactical-cyan/70" />
          <Camera className="h-8 w-8 text-white/30" />
          {(data.timestamp || data.gpsTag) && (
            <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded bg-black/60 px-2 py-0.5">
              {data.timestamp && (
                <span className="flex items-center gap-1 font-mono text-[7px] text-white/80"><Clock className="h-2 w-2" />09:41</span>
              )}
              {data.gpsTag && (
                <span className="flex items-center gap-1 font-mono text-[7px] text-white/80"><MapPin className="h-2 w-2" />33.61, 73.10</span>
              )}
            </div>
          )}
        </div>
        {/* shutter */}
        <div className="flex items-center justify-center py-1">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-tactical-cyan">
            <div className="h-8 w-8 rounded-full bg-tactical-cyan" />
          </div>
        </div>
        <PreviewCard className="flex items-center justify-between">
          <span className="font-mono text-[9px] text-muted-foreground">Required photos</span>
          <span className="font-mono text-[10px] font-bold text-tactical-cyan">0 / {min}</span>
        </PreviewCard>
      </div>
    </PreviewWrapper>
  );
}
