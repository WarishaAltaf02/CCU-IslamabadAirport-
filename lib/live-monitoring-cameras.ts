// Shared camera-feed catalogue for the Live Monitoring module. Consumed by the
// grid page (app/dashboard/live-monitoring/page.tsx) and the per-camera live view
// (app/dashboard/live-monitoring/[camId]/page.tsx).

// A camera whose `dataset` is set is wired to a REAL detection dataset (joined
// AI-vision output). Cameras without `dataset` fall back to the synthetic
// live-roster generator in live-monitoring-detections.ts.
export type CameraDataset =
  | "d2"
  | "d3"
  | "d1h1"
  | "d1h2"
  | "d2h2"
  | "d3h1"
  | "d3h2"
  | "d4h1"
  | "d4h2"
  | "d5h1"
  | "d5h2"
  | "d6h1"
  | "d6h2";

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
  {
    id: "CAM-D1H1",
    name: "D1 · Hour 1",
    zone: "Unassigned Zone",
    src: `${BLOB_BASE}/D1_hourly_video_1.mp4`,
    status: "live",
    dataset: "d1h1",
  },
  {
    id: "CAM-D1H2",
    name: "D1 · Hour 2",
    zone: "Unassigned Zone",
    src: `${BLOB_BASE}/D1_hourly_video_2.mp4`,
    status: "live",
    dataset: "d1h2",
  },
  {
    id: "CAM-D2H2",
    name: "D2 · Hour 2",
    zone: "Perimeter · Vehicle",
    src: `${BLOB_BASE}/D2_hourly_video_2.mp4`,
    status: "live",
    dataset: "d2h2",
  },
  {
    id: "CAM-D3H1",
    name: "D3 · Hour 1",
    zone: "Perimeter · Vehicle",
    src: `${BLOB_BASE}/D3_hourly_video_1.mp4`,
    status: "live",
    dataset: "d3h1",
  },
  {
    id: "CAM-D3H2",
    name: "D3 · Hour 2",
    zone: "Perimeter · Vehicle",
    src: `${BLOB_BASE}/D3_hourly_video_2.mp4`,
    status: "live",
    dataset: "d3h2",
  },
  {
    id: "CAM-D4H1",
    name: "D4 · Hour 1",
    zone: "Unassigned Zone",
    src: `${BLOB_BASE}/D4_hourly_video_1.mp4`,
    status: "live",
    dataset: "d4h1",
  },
  {
    id: "CAM-D4H2",
    name: "D4 · Hour 2",
    zone: "Unassigned Zone",
    src: `${BLOB_BASE}/D4_hourly_video_2.mp4`,
    status: "live",
    dataset: "d4h2",
  },
  {
    id: "CAM-D5H1",
    name: "D5 · Hour 1",
    zone: "Unassigned Zone",
    src: `${BLOB_BASE}/D5_hourly_video_1.mp4`,
    status: "live",
    dataset: "d5h1",
  },
  {
    id: "CAM-D5H2",
    name: "D5 · Hour 2",
    zone: "Unassigned Zone",
    src: `${BLOB_BASE}/D5_hourly_video_2.mp4`,
    status: "live",
    dataset: "d5h2",
  },
  {
    id: "CAM-D6H1",
    name: "D6 · Hour 1",
    zone: "Unassigned Zone",
    src: `${BLOB_BASE}/D6_hourly_video_1.mp4`,
    status: "live",
    dataset: "d6h1",
  },
  {
    id: "CAM-D6H2",
    name: "D6 · Hour 2",
    zone: "Unassigned Zone",
    src: `${BLOB_BASE}/D6_hourly_video_2.mp4`,
    status: "live",
    dataset: "d6h2",
  },
  {
    // No AI-vision output yet (phase1.json missing) — plain video feed only,
    // falls back to the synthetic live-roster generator. Backfill `dataset`
    // once the pipeline output for this segment arrives.
    id: "CAM-D7H2",
    name: "D7 · Hour 2",
    zone: "Unassigned Zone",
    src: `${BLOB_BASE}/D7_hourly_video_2.mp4`,
    status: "live",
  },
  {
    // No AI-vision output yet — plain video feed only, see CAM-D7H2 note above.
    id: "CAM-D8H1",
    name: "D8 · Hour 1",
    zone: "Unassigned Zone",
    src: `${BLOB_BASE}/D8_hourly_video_1.mp4`,
    status: "live",
  },
  {
    // No AI-vision output yet — plain video feed only, see CAM-D7H2 note above.
    id: "CAM-D8H2",
    name: "D8 · Hour 2",
    zone: "Unassigned Zone",
    src: `${BLOB_BASE}/D8_hourly_video_2.mp4`,
    status: "live",
  },
];

export const CAMERA_GROUPS = [
  { id: "all", name: "All Cameras", zones: [] as string[] },
];

export function getCameraById(id: string): CameraFeed | undefined {
  return CAMERA_FEEDS.find((c) => c.id === id);
}
