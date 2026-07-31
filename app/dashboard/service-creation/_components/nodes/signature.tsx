"use client";

import { Signature, PenLine } from "lucide-react";
import { Input } from "@/components/ui/input";
import NodeWrapper from "../node-wrapper";
import PreviewWrapper from "../preview-wrapper";
import { usePreviewToggle, useNodeField } from "../node-utils";
import { SectionLabel, ToggleRow, PreviewCard } from "./fields";

export const SIGNATURE_DEFAULT = {
  title: "Take Signature",
  type: "signature_node",
  signerRole: "Supervisor",
  captureName: true,
  required: true,
};

export function SignatureNode({ id, data, selected }: any) {
  const setField = useNodeField(id);
  const onPreview = usePreviewToggle(id, "signature_preview", data);
  return (
    <NodeWrapper
      selected={selected}
      title="Take Signature"
      description="On-screen sign-off for worker or third party."
      icon={Signature}
      onPreviewClick={onPreview}
    >
      <div className="flex flex-col gap-1.5">
        <SectionLabel>Signer Role</SectionLabel>
        <Input
          value={data.signerRole ?? ""}
          onChange={(e) => setField("signerRole", e.target.value)}
          placeholder="e.g. Supervisor"
          className="font-mono text-xs"
        />
      </div>
      <div className="flex flex-col gap-2">
        <ToggleRow label="Capture signer name" checked={!!data.captureName} onChange={(v) => setField("captureName", v)} />
        <ToggleRow label="Signature required" checked={!!data.required} onChange={(v) => setField("required", v)} />
      </div>
    </NodeWrapper>
  );
}

export function SignaturePreview({ data, selected }: any) {
  const captured = ["Signature image"];
  if (data.captureName) captured.push("Signer name");
  return (
    <PreviewWrapper selected={selected} screenTitle="Sign-off" dataCaptured={captured} okText="Confirm">
      <div className="flex flex-col gap-2.5">
        <p className="font-mono text-[10px] text-foreground/80">{data.signerRole || "Supervisor"} sign-off to close the workflow.</p>
        {/* signature pad */}
        <div className="relative flex h-36 items-center justify-center rounded-lg border border-dashed border-border/70 bg-card/40">
          <PenLine className="h-6 w-6 text-muted-foreground/40" />
          <span className="absolute bottom-2 left-0 right-0 text-center font-mono text-[8px] text-muted-foreground">Sign here</span>
        </div>
        {data.captureName && (
          <PreviewCard>
            <p className="font-mono text-[8px] tracking-wider text-muted-foreground uppercase">Signer name</p>
            <div className="mt-1 h-6 rounded border border-border/60 bg-background/40" />
          </PreviewCard>
        )}
        <div className="flex items-center gap-2">
          <button className="flex-1 rounded-md border border-border/60 py-1.5 font-mono text-[9px] text-muted-foreground">Clear</button>
        </div>
      </div>
    </PreviewWrapper>
  );
}
