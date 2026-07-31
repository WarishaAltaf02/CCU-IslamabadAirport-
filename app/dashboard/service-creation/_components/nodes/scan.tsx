"use client";

import { ScanLine, QrCode } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import NodeWrapper from "../node-wrapper";
import PreviewWrapper from "../preview-wrapper";
import { usePreviewToggle, useNodeField } from "../node-utils";
import { SectionLabel, ToggleRow, PreviewCard } from "./fields";

export const SCAN_DEFAULT = {
  title: "Scan Code",
  type: "scan_node",
  prompt: "Scan Equipment Tag",
  codeType: "both",
  validateRegistry: true,
  required: true,
};

export function ScanNode({ id, data, selected }: any) {
  const setField = useNodeField(id);
  const onPreview = usePreviewToggle(id, "scan_preview", data);
  return (
    <NodeWrapper
      selected={selected}
      title="Scan Code"
      description="Scan a QR or barcode to identify an asset."
      icon={ScanLine}
      onPreviewClick={onPreview}
    >
      <div className="flex flex-col gap-1.5">
        <SectionLabel>Prompt</SectionLabel>
        <Input
          value={data.prompt ?? ""}
          onChange={(e) => setField("prompt", e.target.value)}
          placeholder="e.g. Scan Equipment Tag"
          className="font-mono text-xs"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <SectionLabel>Code Type</SectionLabel>
        <Select value={data.codeType ?? "both"} onValueChange={(v) => setField("codeType", v)}>
          <SelectTrigger className="font-mono text-xs">
            <SelectValue placeholder="Select code type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="qr">QR Code</SelectItem>
            <SelectItem value="barcode">Barcode</SelectItem>
            <SelectItem value="both">QR or Barcode</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-col gap-2">
        <ToggleRow label="Validate against asset registry" checked={!!data.validateRegistry} onChange={(v) => setField("validateRegistry", v)} />
        <ToggleRow label="Scan required" checked={!!data.required} onChange={(v) => setField("required", v)} />
      </div>
    </NodeWrapper>
  );
}

export function ScanPreview({ data, selected }: any) {
  const label = data.codeType === "qr" ? "QR code" : data.codeType === "barcode" ? "barcode" : "QR or barcode";
  return (
    <PreviewWrapper selected={selected} screenTitle="Scan Code" dataCaptured={["Scanned code", "Asset ID"]} okText="Confirm">
      <div className="flex flex-col gap-2.5">
        <p className="font-mono text-[10px] text-foreground/80">{data.prompt || "Scan Equipment Tag"}</p>
        {/* scanner */}
        <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-lg border border-border/60 bg-black/60">
          <div className="absolute left-4 top-4 h-6 w-6 border-l-2 border-t-2 border-tactical-cyan" />
          <div className="absolute right-4 top-4 h-6 w-6 border-r-2 border-t-2 border-tactical-cyan" />
          <div className="absolute left-4 bottom-4 h-6 w-6 border-l-2 border-b-2 border-tactical-cyan" />
          <div className="absolute right-4 bottom-4 h-6 w-6 border-r-2 border-b-2 border-tactical-cyan" />
          <div className="absolute left-4 right-4 h-0.5 bg-tactical-cyan/80 shadow-[0_0_8px_#00E5FF]" style={{ top: "50%" }} />
          <QrCode className="h-12 w-12 text-white/25" />
        </div>
        <p className="text-center font-mono text-[9px] text-muted-foreground">Align the {label} within the frame</p>
        <PreviewCard className="flex items-center justify-between">
          <span className="font-mono text-[9px] text-muted-foreground">Detected asset</span>
          <span className="font-mono text-[10px] font-bold text-tactical-cyan">— awaiting scan —</span>
        </PreviewCard>
      </div>
    </PreviewWrapper>
  );
}
