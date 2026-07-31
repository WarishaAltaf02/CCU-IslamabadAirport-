// Shared camera-feed catalogue for the Live Monitoring module. Consumed by the
// grid page (app/dashboard/live-monitoring/page.tsx) and the per-camera live view
// (app/dashboard/live-monitoring/[camId]/page.tsx).

// A camera whose `dataset` is set is wired to a REAL detection dataset (joined
// AI-vision output). Cameras without `dataset` fall back to the synthetic
// live-roster generator in live-monitoring-detections.ts.
export type CameraDataset = "d2" | "d3";

export interface CameraFeed {
  id: string;
  name: string;
  zone: string;
  /** Plain feed shown on the dashboard grid tile. */
  src: string;
  status: "live" | "offline";
  dataset?: CameraDataset;
  /** Annotated detection feed shown on the right of the live view and used to
   *  drive the real-time data reveal. Falls back to `src` when unset. */
  detectionSrc?: string;
}

// The dashboard shows the cameras that have real detection data. A camera with
// a `detectionSrc` shows its plain feed on the tile and the annotated detection
// feed inside the live view; a camera without one (no plain feed yet) shows the
// detection feed in both places. More D1–D8 cameras are added as data arrives.
// Large detection feeds live in a PRIVATE Azure Blob container. They are streamed
// through a server-side proxy (app/api/camera-feed/[name]) that holds the SAS
// server-side, so the token is never exposed to the browser.
const BLOB_BASE = "/api/camera-feed";

export const CAMERA_FEEDS: CameraFeed[] = [
  {
    id: "CAM-D2",
    name: "D2 · VEHICLE INSPECTION",
    zone: "Perimeter · Vehicle",
    src: `${BLOB_BASE}/d2.mp4`, // detection feed (no plain feed available yet)
    status: "live",
    dataset: "d2",
  },
  {
    id: "CAM-D3",
    name: "D3 · PLATE DETECTION",
    zone: "Perimeter · Vehicle",
    src: `${BLOB_BASE}/d3.mp4`, // detection feed on both the tile and the live view
    status: "live",
    dataset: "d3",
  },
];

export const CAMERA_GROUPS = [
  { id: "all", name: "All Cameras", zones: [] as string[] },
];

export function getCameraById(id: string): CameraFeed | undefined {
  return CAMERA_FEEDS.find((c) => c.id === id);
}
