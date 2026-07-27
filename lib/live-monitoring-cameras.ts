// Shared camera-feed catalogue for the Surveillance module. Consumed by the
// grid page (app/dashboard/surveillance/page.tsx) and the per-camera live view
// (app/dashboard/surveillance/[camId]/page.tsx).

export interface CameraFeed {
  id: string;
  name: string;
  zone: string;
  src: string;
  status: "live" | "offline";
}

// The complete matrix of all 12 camera feeds across the three floor levels.
export const CAMERA_FEEDS: CameraFeed[] = [
  // ── LEVEL 1 TERMINAL CAMERAS (4 FEEDS) ──
  { id: "CAM-112", name: "L1 INTL DEPARTURES CORRIDOR", zone: "Terminal L1", src: "/anomalies/Congestion/Congestion.mp4",                 status: "live" },
  { id: "CAM-105", name: "L1 RESTRICTED STAFF ZONE",    zone: "Terminal L1", src: "/anomalies/Loitering/Loitering.mp4",                   status: "live" },
  { id: "CAM-108", name: "L1 ARRIVALS HALL CAROUSEL 4", zone: "Terminal L1", src: "/anomalies/Unattended Baggage/Unattended baggage.mp4", status: "live" },
  { id: "CAM-121", name: "L1 RESTRICTED APRON ENTRY",   zone: "Terminal L1", src: "/anomalies/Unauthorized entry/unauthorized entry.mp4", status: "live" },

  // ── LEVEL 2 TERMINAL CAMERAS (5 FEEDS) ──
  { id: "CAM-201", name: "L2 PASSPORT CONTROL QUEUE",     zone: "Terminal L2", src: "/anomalies_level2/Crowded.mp4",                                status: "live" },
  { id: "CAM-205", name: "L2 VEHICULAR DEPARTURES LANE",  zone: "Terminal L2", src: "/anomalies_level2/Lane_Congestion.mp4",                        status: "live" },
  { id: "CAM-208", name: "L2 BAGGAGE SORTATION AREA",     zone: "Terminal L2", src: "/anomalies_level2/Luggage Congestion.mp4",                     status: "live" },
  { id: "CAM-212", name: "L2 CONVEYOR TRANSIT FLOOR",     zone: "Terminal L2", src: "/anomalies_level2/Luggages Dropped from Conveyor Belt.mp4",    status: "live" },
  { id: "CAM-215", name: "L2 GATE 24 DEPARTURES LOUNGE",  zone: "Terminal L2", src: "/anomalies_level2/Overcrowded.mp4",                            status: "live" },

  // ── LEVEL 3 TERMINAL CAMERAS (3 FEEDS) ──
  { id: "CAM-301", name: "L3 BOARDING CONCOURSE GATE 12", zone: "Terminal L3", src: "/anomalies_level3/Camera Fault.mp4", status: "live" },
  { id: "CAM-305", name: "L3 JET BRIDGE ALPHA PASSAGE",   zone: "Terminal L3", src: "/anomalies_level3/Jet Bridge.mp4",   status: "live" },
  { id: "CAM-308", name: "L3 JET BRIDGE BRAVO PASSAGE",   zone: "Terminal L3", src: "/anomalies_level3/Jet Bridge 2.mp4", status: "live" },
];

export const CAMERA_GROUPS = [
  { id: "all",         name: "All Levels",      zones: [] as string[] },
  { id: "terminal-l1", name: "Level 1 Terminal", zones: ["Terminal L1"] },
  { id: "terminal-l2", name: "Level 2 Terminal", zones: ["Terminal L2"] },
  { id: "terminal-l3", name: "Level 3 Terminal", zones: ["Terminal L3"] },
];

export function getCameraById(id: string): CameraFeed | undefined {
  return CAMERA_FEEDS.find((c) => c.id === id);
}
