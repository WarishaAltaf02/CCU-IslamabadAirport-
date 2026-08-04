"use client";

import { CircleCheckBig, ShieldCheck, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import NodeWrapper from "../node-wrapper";
import PreviewWrapper from "../preview-wrapper";
import { usePreviewToggle, useNodeField } from "../node-utils";
import { SectionLabel, PreviewCard } from "./fields";

export const CONFIRM_DEFAULT = {
  title: "Confirmation",
  type: "confirm_node",
  heading: "Confirm Completion",
  message: "Review the captured details and confirm this step is complete.",
  buttonLabel: "Confirm & Continue",
};

export function ConfirmNode({ id, data, selected }: any) {
  const setField = useNodeField(id);
  const onPreview = usePreviewToggle(id, "confirm_preview", data);
  return (
    <NodeWrapper
      selected={selected}
      title="Confirmation"
      description="Review-and-confirm screen to acknowledge a step."
      icon={CircleCheckBig}
      onPreviewClick={onPreview}
    >
      <div className="flex flex-col gap-1.5">
        <SectionLabel>Heading</SectionLabel>
        <Input
          value={data.heading ?? ""}
          onChange={(e) => setField("heading", e.target.value)}
          placeholder="e.g. Confirm Completion"
          className="font-mono text-xs"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <SectionLabel>Message</SectionLabel>
        <Textarea
          value={data.message ?? ""}
          onChange={(e) => setField("message", e.target.value)}
          placeholder="Review instructions…"
          className="min-h-14 font-mono text-[11px]"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <SectionLabel>Button Label</SectionLabel>
        <Input
          value={data.buttonLabel ?? ""}
          onChange={(e) => setField("buttonLabel", e.target.value)}
          placeholder="e.g. Confirm & Continue"
          className="font-mono text-xs"
        />
      </div>
    </NodeWrapper>
  );
}

export function ConfirmPreview({ data, selected }: any) {
  return (
    <PreviewWrapper selected={selected} screenTitle="Confirmation" dataCaptured={["Confirm flag", "Timestamp"]} okText={data.buttonLabel || "Confirm"}>
      <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-tactical-cyan/15 text-tactical-cyan">
          <ShieldCheck className="h-8 w-8" />
        </div>
        <h3 className="font-mono text-[13px] font-bold text-foreground">{data.heading || "Confirm Completion"}</h3>
        <p className="font-mono text-[9px] leading-relaxed text-muted-foreground">
          {data.message || "Review the captured details and confirm this step is complete."}
        </p>
        <PreviewCard className="mt-2 flex w-full items-center gap-2">
          <Clock className="h-3 w-3 text-tactical-cyan" />
          <span className="font-mono text-[8px] text-muted-foreground">Acknowledged at 09:41 • auto time-stamped</span>
        </PreviewCard>
      </div>
    </PreviewWrapper>
  );
}
