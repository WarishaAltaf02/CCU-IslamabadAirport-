"use client";

import { NotebookPen, Mic, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import NodeWrapper from "../node-wrapper";
import PreviewWrapper from "../preview-wrapper";
import { usePreviewToggle, useNodeField } from "../node-utils";
import { SectionLabel, ToggleRow, PreviewCard } from "./fields";

export const NOTES_DEFAULT = {
  title: "Capture Notes",
  type: "notes_node",
  prompt: "Observations",
  allowVoice: true,
  required: false,
};

export function NotesNode({ id, data, selected }: any) {
  const setField = useNodeField(id);
  const onPreview = usePreviewToggle(id, "notes_preview", data);
  return (
    <NodeWrapper
      selected={selected}
      title="Capture Notes"
      description="Free-text or voice note for observations."
      icon={NotebookPen}
      onPreviewClick={onPreview}
    >
      <div className="flex flex-col gap-1.5">
        <SectionLabel>Prompt</SectionLabel>
        <Input
          value={data.prompt ?? ""}
          onChange={(e) => setField("prompt", e.target.value)}
          placeholder="e.g. Observations"
          className="font-mono text-xs"
        />
      </div>
      <div className="flex flex-col gap-2">
        <ToggleRow label="Allow voice note" checked={!!data.allowVoice} onChange={(v) => setField("allowVoice", v)} />
        <ToggleRow label="Text required" checked={!!data.required} onChange={(v) => setField("required", v)} />
      </div>
    </NodeWrapper>
  );
}

export function NotesPreview({ data, selected }: any) {
  const captured = ["Text"];
  if (data.allowVoice) captured.push("Audio");
  captured.push("Timestamp");
  return (
    <PreviewWrapper selected={selected} screenTitle="Capture Notes" dataCaptured={captured} okText="Save">
      <div className="flex flex-col gap-2.5">
        <p className="font-mono text-[10px] text-foreground/80">{data.prompt || "Observations"}</p>
        <div className="h-28 rounded-lg border border-border/60 bg-card/60 p-2 font-mono text-[9px] text-muted-foreground">
          Type your observation…
        </div>
        {data.allowVoice && (
          <PreviewCard className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-tactical-cyan/15 text-tactical-cyan">
              <Mic className="h-4 w-4" />
            </div>
            <div className="flex flex-1 items-center gap-0.5">
              {[6, 12, 8, 16, 10, 14, 7, 12, 9].map((h, i) => (
                <span key={i} className="w-0.5 rounded bg-tactical-cyan/60" style={{ height: h }} />
              ))}
            </div>
            <span className="font-mono text-[8px] text-muted-foreground">Hold to record</span>
          </PreviewCard>
        )}
        <div className="flex items-center gap-1.5">
          <Clock className="h-3 w-3 text-muted-foreground" />
          <span className="font-mono text-[9px] text-muted-foreground">Auto time-stamped on save</span>
        </div>
      </div>
    </PreviewWrapper>
  );
}
