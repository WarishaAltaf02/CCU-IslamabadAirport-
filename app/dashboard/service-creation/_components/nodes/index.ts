import type { LucideIcon } from "lucide-react";
import { MapPin, Camera, ListChecks, ScanLine, Signature, NotebookPen, CircleCheckBig } from "lucide-react";

import StartNode from "../start-node";
import { LocationNode, LocationPreview, LOCATION_DEFAULT } from "./location";
import { PictureNode, PicturePreview, PICTURE_DEFAULT } from "./picture";
import { ChecklistNode, ChecklistPreview, CHECKLIST_DEFAULT } from "./checklist";
import { ScanNode, ScanPreview, SCAN_DEFAULT } from "./scan";
import { SignatureNode, SignaturePreview, SIGNATURE_DEFAULT } from "./signature";
import { NotesNode, NotesPreview, NOTES_DEFAULT } from "./notes";
import { ConfirmNode, ConfirmPreview, CONFIRM_DEFAULT } from "./confirmation";

// React Flow node-type registry (config nodes + their mobile previews).
export const nodeTypes = {
  start_node: StartNode,
  location_node: LocationNode,
  location_preview: LocationPreview,
  picture_node: PictureNode,
  picture_preview: PicturePreview,
  checklist_node: ChecklistNode,
  checklist_preview: ChecklistPreview,
  scan_node: ScanNode,
  scan_preview: ScanPreview,
  signature_node: SignatureNode,
  signature_preview: SignaturePreview,
  notes_node: NotesNode,
  notes_preview: NotesPreview,
  confirm_node: ConfirmNode,
  confirm_preview: ConfirmPreview,
};

export interface TaskComponent {
  label: string;
  nodeType: string;
  icon: LucideIcon;
  default: Record<string, unknown>;
}

export interface TaskGroup {
  label: string;
  icon: LucideIcon;
  children: TaskComponent[];
}

// The FSD "Task Component Library", grouped for the toolbar.
export const TASK_GROUPS: TaskGroup[] = [
  {
    label: "Location & Navigation",
    icon: MapPin,
    children: [
      { label: "Go to Location", nodeType: "location_node", icon: MapPin, default: LOCATION_DEFAULT },
    ],
  },
  {
    label: "Capture & Evidence",
    icon: Camera,
    children: [
      { label: "Take Picture", nodeType: "picture_node", icon: Camera, default: PICTURE_DEFAULT },
      { label: "Scan Code", nodeType: "scan_node", icon: ScanLine, default: SCAN_DEFAULT },
      { label: "Capture Notes", nodeType: "notes_node", icon: NotebookPen, default: NOTES_DEFAULT },
    ],
  },
  {
    label: "Verification & Sign-off",
    icon: ListChecks,
    children: [
      { label: "Form / Checklist", nodeType: "checklist_node", icon: ListChecks, default: CHECKLIST_DEFAULT },
      { label: "Take Signature", nodeType: "signature_node", icon: Signature, default: SIGNATURE_DEFAULT },
      { label: "Confirmation", nodeType: "confirm_node", icon: CircleCheckBig, default: CONFIRM_DEFAULT },
    ],
  },
];
