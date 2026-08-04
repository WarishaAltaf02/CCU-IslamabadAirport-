"use client";

// Shared catalogue of "services" (workflows), persisted to localStorage so
// services saved in the builder survive a full reload. The Service Creation
// builder saves into it; the Task Assignment page reads from it to link a
// service to a job. Seeded so it's never empty.
import { useEffect } from "react";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

// Enough to rebuild a node on the canvas when a saved service is re-opened.
export interface SavedStep {
  nodeType: string; // e.g. "location_node"
  data: Record<string, unknown>; // the node's config (has `title`, `type`)
}

export interface Service {
  id: string;
  name: string;
  description?: string;
  steps: SavedStep[];
  source: "seed" | "builder";
  createdAt: string; // HH:MM
}

const step = (nodeType: string, title: string): SavedStep => ({ nodeType, data: { title, type: nodeType } });

const SEED: Service[] = [
  {
    id: "runway-inspection",
    name: "Runway Inspection",
    description: "Surface-condition inspection of a runway zone.",
    source: "seed",
    createdAt: "—",
    steps: [
      step("location_node", "Go to Inspection Zone"),
      step("picture_node", "Capture Surface Photo"),
      step("checklist_node", "Condition Checklist"),
      step("scan_node", "Scan Equipment Tag"),
      step("signature_node", "Supervisor Sign-off"),
      step("notes_node", "Field Observations"),
      step("confirm_node", "Close-out"),
    ],
  },
  {
    id: "apron-sweep",
    name: "Apron Sweep Inspection",
    description: "FOD sweep and stand-area inspection.",
    source: "seed",
    createdAt: "—",
    steps: [
      step("location_node", "Go to Stand"),
      step("picture_node", "Capture FOD Photo"),
      step("checklist_node", "Sweep Checklist"),
      step("confirm_node", "Close-out"),
    ],
  },
  {
    id: "perimeter-check",
    name: "Perimeter Fence Check",
    description: "Perimeter integrity and lighting check.",
    source: "seed",
    createdAt: "—",
    steps: [
      step("location_node", "Go to Fence Section"),
      step("picture_node", "Capture Fence Photo"),
      step("scan_node", "Scan Section Tag"),
      step("signature_node", "Officer Sign-off"),
    ],
  },
];

interface ServicesState {
  services: Service[];
  addService: (service: Service) => void;
}

export const useServicesStore = create<ServicesState>()(
  persist(
    (set) => ({
      services: SEED,
      addService: (service) => set((s) => ({ services: [service, ...s.services] })),
    }),
    {
      name: "ccu-services",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // Rehydrate manually after mount (see useHydrateServices) to avoid an
      // SSR/client hydration mismatch.
      skipHydration: true,
      // Always keep the seed services present alongside any persisted ones.
      merge: (persisted, current) => {
        const p = persisted as ServicesState | undefined;
        const seedIds = new Set(SEED.map((s) => s.id));
        const extra = (p?.services ?? []).filter((s) => !seedIds.has(s.id));
        return { ...current, services: [...extra, ...SEED] };
      },
    }
  )
);

export const useServices = (): Service[] => useServicesStore((s) => s.services);
export const addService = (service: Service) => useServicesStore.getState().addService(service);

// Call once in a client page to load persisted services from localStorage.
export function useHydrateServices() {
  useEffect(() => {
    useServicesStore.persist.rehydrate();
  }, []);
}
