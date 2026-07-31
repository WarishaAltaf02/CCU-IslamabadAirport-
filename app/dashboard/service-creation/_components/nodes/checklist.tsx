"use client";

import { ListChecks, Plus, Trash2, Check, X as XIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import NodeWrapper from "../node-wrapper";
import PreviewWrapper from "../preview-wrapper";
import { usePreviewToggle, useNodeField } from "../node-utils";
import { SectionLabel, ToggleRow } from "./fields";

interface Item {
  title: string;
  visible: boolean;
}

export const CHECKLIST_DEFAULT = {
  title: "Condition Checklist",
  type: "checklist_node",
  checklist: [
    { title: "Surface free of debris", visible: true },
    { title: "No visible cracks or damage", visible: true },
    { title: "Markings clearly visible", visible: true },
  ] as Item[],
  showNotes: true,
  notes: "",
};

export function ChecklistNode({ id, data, selected }: any) {
  const setField = useNodeField(id);
  const onPreview = usePreviewToggle(id, "checklist_preview", data);
  const items: Item[] = data.checklist ?? [];

  const update = (next: Item[]) => setField("checklist", [...next]);

  return (
    <NodeWrapper
      selected={selected}
      title="Form / Checklist"
      description="Structured pass/fail checks and fields."
      icon={ListChecks}
      onPreviewClick={onPreview}
    >
      <SectionLabel>Checklist Items</SectionLabel>
      <div className="flex max-h-[220px] flex-col gap-1.5 overflow-y-auto pr-1">
        {items.map((item, index) => (
          <div className="flex items-center gap-1.5" key={index}>
            <Checkbox
              checked={item.visible}
              onCheckedChange={(v) => {
                const t = [...items];
                t[index] = { ...t[index], visible: !!v };
                update(t);
              }}
              className="data-[state=checked]:bg-tactical-cyan data-[state=checked]:border-tactical-cyan data-[state=checked]:text-black"
            />
            <Input
              value={item.title}
              placeholder="Check item"
              onChange={(e) => {
                const t = [...items];
                t[index] = { ...t[index], title: e.target.value };
                update(t);
              }}
              className="h-7 font-mono text-[11px]"
            />
            <Button
              size="icon-xs"
              variant="ghost"
              className="text-muted-foreground"
              onClick={() => {
                const t = [...items];
                t.splice(index + 1, 0, { title: "", visible: true });
                update(t);
              }}
            >
              <Plus />
            </Button>
            {items.length > 1 && (
              <Button
                size="icon-xs"
                variant="ghost"
                className="text-muted-foreground hover:text-tactical-red"
                onClick={() => {
                  const t = [...items];
                  t.splice(index, 1);
                  update(t);
                }}
              >
                <Trash2 />
              </Button>
            )}
          </div>
        ))}
      </div>
      <ToggleRow label="Notes field" checked={!!data.showNotes} onChange={(v) => setField("showNotes", v)} />
      {data.showNotes && (
        <Textarea
          value={data.notes ?? ""}
          onChange={(e) => setField("notes", e.target.value)}
          placeholder="Instructions for the worker…"
          className="min-h-14 font-mono text-[11px]"
        />
      )}
    </NodeWrapper>
  );
}

export function ChecklistPreview({ data, selected }: any) {
  const items: Item[] = (data.checklist ?? []).filter((i: Item) => i.visible);
  return (
    <PreviewWrapper selected={selected} screenTitle={data.title || "Checklist"} dataCaptured={["Field values", "Flags"]} okText="Submit">
      <div className="flex flex-col gap-2">
        {items.map((item, i) => (
          <div key={i} className="flex items-center justify-between rounded-lg border border-border/60 bg-card/60 p-2">
            <span className="font-mono text-[10px] text-foreground/90">{item.title || "Check item"}</span>
            <div className="flex items-center gap-1">
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-tactical-green/40 text-tactical-green">
                <Check className="h-3 w-3" />
              </span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-border/60 text-muted-foreground">
                <XIcon className="h-3 w-3" />
              </span>
            </div>
          </div>
        ))}
        {data.showNotes && (
          <div className="mt-1">
            <p className="font-mono text-[9px] text-muted-foreground">Notes</p>
            <div className="mt-1 rounded-lg border border-border/60 bg-card/60 p-2 font-mono text-[9px] text-foreground/70">
              {data.notes?.length > 0 ? data.notes : "Add observations…"}
            </div>
          </div>
        )}
      </div>
    </PreviewWrapper>
  );
}
