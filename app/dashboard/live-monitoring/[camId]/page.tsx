"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  AlertTriangle,
  ChevronRight,
  Radio,
  Search,
  ShieldAlert,
  ShieldCheck,
  User,
  Car,
  Truck,
  Briefcase,
  Box,
  X,
  Cctv,
  Users,
  ScanLine,
  Gauge,
  Clock,
  type LucideIcon,
} from "lucide-react";
import { getCameraById, type CameraFeed } from "@/lib/live-monitoring-cameras";
import {
  buildRoster,
  type Detection,
  type DetectionType,
  type DetectionFlag,
} from "@/lib/live-monitoring-detections";
import { DATASET_LOADERS, type DetectionDataset } from "@/lib/live-monitoring/datasets";
import type { DetectionVehicle, DetectionTimelineRow } from "@/lib/live-monitoring/detection-types";

// New subjects are revealed one at a time, REVEAL_MS apart, to feel like a live
// feed — then it stops once the camera's roster is exhausted.
const REVEAL_MS = 2200;

const detectionTypeIcon: Record<DetectionType, LucideIcon> = {
  person: User,
  vehicle: Car,
  baggage: Briefcase,
  object: Box,
};

const flagConfig: Record<DetectionFlag, { label: string; text: string; bar: string; chip: string }> = {
  alert:  { label: "ALERT",   text: "text-tactical-red",   bar: "bg-tactical-red",   chip: "border-tactical-red/40 bg-tactical-red/15 text-tactical-red"     },
  watch:  { label: "WATCH",   text: "text-tactical-amber", bar: "bg-tactical-amber", chip: "border-tactical-amber/40 bg-tactical-amber/15 text-tactical-amber" },
  normal: { label: "CLEARED", text: "text-tactical-green", bar: "bg-tactical-green", chip: "border-tactical-green/40 bg-tactical-green/15 text-tactical-green" },
};

// Grab a square crop of the live video frame as a small JPEG data-URI, biased
// toward the upper-centre of the frame where subjects usually appear.
function captureSnapshot(video: HTMLVideoElement | null): string | null {
  if (!video || video.readyState < 2 || !video.videoWidth) return null;
  try {
    const vw = video.videoWidth;
    const vh = video.videoHeight;
    const size = Math.min(vw, vh) * (0.28 + Math.random() * 0.12);
    const sx = Math.max(0, Math.min(vw - size, vw * (0.15 + Math.random() * 0.55)));
    const sy = Math.max(0, Math.min(vh - size, vh * (0.08 + Math.random() * 0.45)));
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(video, sx, sy, size, size, 0, 0, 128, 128);
    return canvas.toDataURL("image/jpeg", 0.72);
  } catch {
    return null;
  }
}

function Thumb({ det, size }: { det: Detection; size: string }) {
  const Icon = detectionTypeIcon[det.type];
  return (
    <div className={`relative ${size} shrink-0 rounded-md overflow-hidden border border-border/50 bg-black`}>
      {det.snapshot ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={det.snapshot} alt={det.title} className="h-full w-full object-cover" />
      ) : (
        <div className="h-full w-full flex items-center justify-center bg-muted/40">
          <Icon className="h-5 w-5 text-muted-foreground" />
        </div>
      )}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 3px)" }} />
    </div>
  );
}

function AlertBadge({ det, full = false }: { det: Detection; full?: boolean }) {
  if (!det.alert) {
    return (
      <span className="inline-flex items-center gap-1 font-mono text-[9px] font-bold px-1.5 py-0.5 rounded border tracking-widest border-tactical-green/40 bg-tactical-green/15 text-tactical-green">
        <ShieldCheck className="h-3 w-3" /> CLEARED
      </span>
    );
  }
  const cfg = flagConfig[det.alert.severity];
  return (
    <span className={`inline-flex items-center gap-1 font-mono text-[9px] font-bold px-1.5 py-0.5 rounded border tracking-widest ${cfg.chip}`}>
      <ShieldAlert className="h-3 w-3" /> {full ? det.alert.label : det.alert.code}
    </span>
  );
}

// ── Detail dialog — complete details for a clicked row (synthetic feeds) ──
function DetectionDetailModal({ det, cameraName, onClose }: { det: Detection; cameraName: string; onClose: () => void }) {
  const Icon = detectionTypeIcon[det.type];
  const cfg = flagConfig[det.flag];

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl bg-card border border-border/60 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col fade-in-up">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/40 shrink-0">
          <h2 className="font-mono font-bold text-foreground text-base tracking-tight">Detection Detail — {det.id}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-accent/50 transition-colors text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-6 space-y-5">
          {/* Identity header */}
          <div className="flex items-center gap-4">
            <Thumb det={det} size="h-20 w-20" />
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Icon className={`h-4 w-4 ${cfg.text}`} />
                <span className="font-mono text-lg font-bold text-foreground truncate">{det.title}</span>
              </div>
              <p className="font-mono text-xs text-muted-foreground truncate">{det.subtitle}</p>
              <div className="mt-2"><AlertBadge det={det} full /></div>
            </div>
          </div>

          {/* Alert block */}
          {det.alert && (
            <div className={`rounded-xl border p-4 space-y-3 ${flagConfig[det.alert.severity].chip}`}>
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4" />
                <span className="font-mono text-xs font-bold tracking-widest">{det.alert.code} · {det.alert.label}</span>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-[9px] tracking-[0.18em] uppercase font-semibold opacity-70">Reason</p>
                <p className="font-mono text-[12px] text-foreground/80 leading-relaxed">{det.alert.reason}</p>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-[9px] tracking-[0.18em] uppercase font-semibold opacity-70">Recommended Action</p>
                <p className="font-mono text-[12px] text-foreground/80 leading-relaxed">{det.alert.action}</p>
              </div>
            </div>
          )}

          {/* Detail table */}
          <div className="rounded-xl border border-border/40 overflow-hidden">
            {det.fields.map((f, i) => (
              <div key={f.label} className={`flex items-center justify-between gap-3 px-5 py-3 bg-secondary/40 ${i !== det.fields.length - 1 ? "border-b border-border/30" : ""}`}>
                <span className="font-mono text-[11px] text-muted-foreground">{f.label}</span>
                <span className="font-mono text-[12px] font-semibold text-foreground text-right">{f.value}</span>
              </div>
            ))}
          </div>

          {/* Meta */}
          <div className="rounded-xl border border-border/40 overflow-hidden">
            {[
              { label: "Track ID", value: det.id },
              { label: "Camera", value: cameraName },
              { label: "Detected At", value: det.timestamp },
            ].map(({ label, value }, i, arr) => (
              <div key={label} className={`flex items-center justify-between px-5 py-3 bg-secondary/40 ${i !== arr.length - 1 ? "border-b border-border/30" : ""}`}>
                <span className="font-mono text-[11px] text-muted-foreground">{label}</span>
                <span className="font-mono text-[12px] font-semibold text-foreground">{value}</span>
              </div>
            ))}
            {/* Confidence */}
            <div className="flex items-center justify-between px-5 py-3 bg-secondary/40 border-t border-border/30">
              <span className="font-mono text-[11px] text-muted-foreground">AI Confidence</span>
              <div className="flex items-center gap-3">
                <div className="w-32 h-1.5 rounded-full bg-muted/40 overflow-hidden">
                  <div className={`h-full rounded-full ${cfg.bar}`} style={{ width: `${det.confidence}%` }} />
                </div>
                <span className={`font-mono text-[12px] font-bold ${cfg.text}`}>{det.confidence}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SYNTHETIC live view — the original mock-roster feed used by every camera that
// is not wired to a real dataset.
// ─────────────────────────────────────────────────────────────────────────────
function SyntheticLiveView({ camera }: { camera: CameraFeed }) {
  const router = useRouter();
  const camId = camera.id;

  const [detections, setDetections] = useState<Detection[]>([]);
  const [selected, setSelected] = useState<Detection | null>(null);
  const [search, setSearch] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Build the camera's fixed roster, then reveal one subject at a time.
    const roster = buildRoster(camId);
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;

    const reveal = () => {
      if (i >= roster.length) return;
      const base = roster[i];
      i += 1;
      const now = new Date().toLocaleTimeString("en-GB", { hour12: false });
      const snapshot = captureSnapshot(videoRef.current);
      setDetections(prev => [{ ...base, snapshot, timestamp: now }, ...prev]);
      timer = setTimeout(reveal, REVEAL_MS);
    };

    timer = setTimeout(reveal, 400);
    return () => clearTimeout(timer);
  }, [camId]);

  const alertCount = detections.filter(d => d.alert).length;
  const newestId = detections[0]?.id;

  const query = search.trim().toLowerCase();
  const filtered = query === ""
    ? detections
    : detections.filter(d =>
        d.title.toLowerCase().includes(query) ||
        d.subtitle.toLowerCase().includes(query) ||
        d.type.toLowerCase().includes(query) ||
        d.id.toLowerCase().includes(query) ||
        (d.alert
          ? d.alert.code.toLowerCase().includes(query) || d.alert.label.toLowerCase().includes(query)
          : "cleared".includes(query))
      );

  return (
    <div className="flex h-[calc(100vh-5rem)] -m-4 flex-col bg-background">
      {/* ── HEADER ── */}
      <div className="h-14 shrink-0 px-4 md:px-6 flex items-center justify-between border-b border-border/50 bg-card/40 backdrop-blur">
        <div className="flex items-center gap-3 min-w-0">
          <button onClick={() => router.push("/dashboard/live-monitoring")} className="p-1.5 rounded-md hover:bg-accent/50 transition-colors text-muted-foreground hover:text-foreground shrink-0">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-2 w-2 rounded-full bg-tactical-red blink shrink-0" />
            <h1 className="text-sm md:text-base font-bold tracking-tight truncate">{camera.id} · {camera.name}</h1>
          </div>
        </div>
        <div className="flex items-center gap-3 md:gap-4 shrink-0">
          {alertCount > 0 && (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md bg-tactical-red/10 border border-tactical-red/30 text-tactical-red">
              <AlertTriangle className="h-3.5 w-3.5 blink" />
              <span className="font-mono text-[10px] font-bold tracking-wider">{alertCount} ALERT{alertCount === 1 ? "" : "S"}</span>
            </div>
          )}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-tactical-red/15 border border-tactical-red/40 text-tactical-red">
            <div className="h-2 w-2 rounded-full bg-tactical-red blink" />
            <span className="font-mono text-[10px] font-bold tracking-widest leading-none">THREATCON: BRAVO</span>
          </div>
        </div>
      </div>

      {/* ── BODY: table left, video right ── */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        {/* LEFT — live detection table */}
        <div className="flex-1 min-w-0 flex flex-col border-b lg:border-b-0 lg:border-r border-border/50">
          {/* Toolbar */}
          <div className="shrink-0 px-4 py-2 flex items-center gap-3 border-b border-border/40 bg-secondary/20">
            <div className="flex items-center gap-2 shrink-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tactical-cyan/60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-tactical-cyan" />
              </span>
              <span className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase font-bold hidden sm:inline">Detected Objects</span>
              <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded border border-tactical-cyan/40 bg-tactical-cyan/10 text-tactical-cyan tabular-nums">{detections.length}</span>
            </div>
            {/* Search */}
            <div className="relative flex-1 max-w-[280px]">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search subject, alert, type…"
                className="w-full bg-background/50 border border-border/60 rounded-md pl-8 pr-3 py-1.5 text-xs font-mono focus:outline-none focus:border-tactical-cyan/50 transition-colors"
              />
            </div>
            <div className="items-center gap-1.5 text-tactical-green ml-auto shrink-0 hidden lg:flex">
              <Radio className="h-3.5 w-3.5" />
              <span className="font-mono text-[9px] tracking-wider">REAL-TIME INFERENCE</span>
            </div>
          </div>

          {/* Table */}
          <div className="flex-1 overflow-y-auto">
            {detections.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground/40 p-6">
                <Cctv className="h-8 w-8 mb-2 animate-pulse" />
                <span className="font-mono text-[10px] tracking-[0.2em] font-bold">INITIALISING FEED…</span>
              </div>
            ) : filtered.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground/40 p-6">
                <Search className="h-8 w-8 mb-2" />
                <span className="font-mono text-[10px] tracking-[0.2em] font-bold text-center">NO MATCHING DETECTIONS</span>
                <span className="font-mono text-[9px] text-muted-foreground/60 mt-1">for “{search}”</span>
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead className="sticky top-0 bg-secondary/50 backdrop-blur z-10 border-b border-border/40">
                  <tr>
                    <th className="px-4 py-3 font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase font-bold">Subject</th>
                    <th className="px-3 py-3 font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase font-bold hidden sm:table-cell">Type</th>
                    <th className="px-3 py-3 font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase font-bold">Alert</th>
                    <th className="px-3 py-3 font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase font-bold hidden md:table-cell">Conf</th>
                    <th className="px-4 py-3 font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase font-bold text-right">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((det) => {
                    const cfg = flagConfig[det.flag];
                    return (
                      <tr
                        key={det.id}
                        onClick={() => setSelected(det)}
                        className={`border-b border-border/20 hover:bg-secondary/50 cursor-pointer transition-colors ${det.id === newestId ? "bg-tactical-cyan/[0.06]" : ""}`}
                      >
                        {/* Subject */}
                        <td className="px-4 py-2.5">
                          <div className="flex items-center gap-3 min-w-0">
                            <Thumb det={det} size="h-10 w-10" />
                            <div className="min-w-0">
                              <div className="font-mono text-[12px] font-bold text-foreground truncate">{det.title}</div>
                              <div className="font-mono text-[9px] text-muted-foreground truncate">{det.subtitle}</div>
                            </div>
                          </div>
                        </td>
                        {/* Type */}
                        <td className="px-3 py-2.5 hidden sm:table-cell">
                          <span className="font-mono text-[10px] text-muted-foreground capitalize">{det.type}</span>
                        </td>
                        {/* Alert */}
                        <td className="px-3 py-2.5"><AlertBadge det={det} /></td>
                        {/* Confidence */}
                        <td className="px-3 py-2.5 hidden md:table-cell">
                          <div className="flex items-center gap-2">
                            <div className="w-14 h-1 rounded-full bg-muted/30 overflow-hidden">
                              <div className={`h-full rounded-full ${cfg.bar}`} style={{ width: `${det.confidence}%` }} />
                            </div>
                            <span className={`font-mono text-[10px] font-bold ${cfg.text} tabular-nums`}>{det.confidence}%</span>
                          </div>
                        </td>
                        {/* Time */}
                        <td className="px-4 py-2.5 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <span className="font-mono text-[10px] text-muted-foreground tabular-nums">{det.timestamp}</span>
                            <ChevronRight className="h-3 w-3 text-muted-foreground/50" />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* RIGHT — live video */}
        <div className="w-full lg:w-[44%] lg:max-w-[760px] shrink-0 bg-black relative flex items-center justify-center min-h-[260px]">
          {/* Header overlay */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded bg-black/60 border border-white/10 backdrop-blur-md pointer-events-none">
            <div className="h-2 w-2 rounded-full bg-tactical-red blink" />
            <span className="font-mono text-[10px] md:text-xs font-bold text-white tracking-widest">{camera.id} · LIVE</span>
          </div>

          <video
            ref={videoRef}
            src={camera.src}
            autoPlay loop muted playsInline
            className="w-full h-full max-h-[calc(100vh-8rem)] object-contain pointer-events-none"
          />

          {/* Bottom info overlays */}
          <div className="absolute bottom-5 left-5 z-20 flex flex-wrap items-center gap-2 md:gap-3 pointer-events-none">
            <div className="px-3 py-2 bg-black/60 border border-tactical-green/30 backdrop-blur-md rounded">
              <span className="font-mono text-[9px] text-tactical-green block mb-0.5">STATUS</span>
              <span className="font-mono text-[10px] text-white font-bold tracking-widest">RECORDING</span>
            </div>
            <div className="px-3 py-2 bg-black/60 border border-white/10 backdrop-blur-md rounded hidden sm:block">
              <span className="font-mono text-[9px] text-white/50 block mb-0.5">ZONE</span>
              <span className="font-mono text-[10px] text-white font-bold tracking-widest uppercase">{camera.zone}</span>
            </div>
            <div className="px-3 py-2 bg-black/60 border border-white/10 backdrop-blur-md rounded hidden sm:block">
              <span className="font-mono text-[9px] text-white/50 block mb-0.5">RESOLUTION</span>
              <span className="font-mono text-[10px] text-white font-bold tracking-widest">1080P/60FPS</span>
            </div>
          </div>

          {/* Grid mask */}
          <div className="absolute inset-0 z-10 pointer-events-none opacity-20 bg-[linear-gradient(rgba(0,255,157,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,157,0.1)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
        </div>
      </div>

      {/* ── ROW DETAIL DIALOG ── */}
      {selected && (
        <DetectionDetailModal det={selected} cameraName={`${camera.id} · ${camera.name}`} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// D3 REAL-DATA live view — driven by the joined detection dataset. Rows are
// revealed in sync with the video clock (a vehicle appears when it enters the
// clip). Two tabs: per-vehicle tracks and the per-second timeline.
// ─────────────────────────────────────────────────────────────────────────────

const congestionColor: Record<string, { text: string; chip: string; dot: string }> = {
  clear:    { text: "text-tactical-green", chip: "border-tactical-green/40 bg-tactical-green/15 text-tactical-green", dot: "bg-tactical-green" },
  light:    { text: "text-tactical-green", chip: "border-tactical-green/40 bg-tactical-green/15 text-tactical-green", dot: "bg-tactical-green" },
  moderate: { text: "text-tactical-amber", chip: "border-tactical-amber/40 bg-tactical-amber/15 text-tactical-amber", dot: "bg-tactical-amber" },
  heavy:    { text: "text-tactical-red",   chip: "border-tactical-red/40 bg-tactical-red/15 text-tactical-red",       dot: "bg-tactical-red" },
};

function congestionCfg(level: string | null) {
  return congestionColor[level ?? "light"] ?? congestionColor.light;
}

function vehicleIcon(cls: string): LucideIcon {
  const c = cls.toLowerCase();
  if (c.includes("truck") || c.includes("bus")) return Truck;
  return Car;
}

function clockLabel(s: number) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

function hhmmss(iso: string) {
  // "2026-05-15T05:33:03" -> "05:33:03"
  const t = iso.split("T")[1] ?? iso;
  return t;
}

// crop / plate thumbnail with scanline overlay
function ImgThumb({ src, alt, size, fallback: Fallback }: { src: string | null; alt: string; size: string; fallback: LucideIcon }) {
  return (
    <div className={`relative ${size} shrink-0 rounded-md overflow-hidden border border-border/50 bg-black`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
      ) : (
        <div className="h-full w-full flex items-center justify-center bg-muted/40">
          <Fallback className="h-5 w-5 text-muted-foreground" />
        </div>
      )}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 3px)" }} />
    </div>
  );
}

// Detail dialog for a clicked vehicle row — shows crop + plate images and every
// field joined from phase1/crops/plates for that track.
function VehicleDetailModal({ v, cameraName, onClose }: { v: DetectionVehicle; cameraName: string; onClose: () => void }) {
  const Icon = vehicleIcon(v.cls);
  const ccfg = congestionCfg(v.congestionAtEntry);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // A track that touches a clip boundary has one unknown endpoint — don't
  // present a boundary timestamp as a real entry/exit.
  const enteredValue = v.entryCensored
    ? `In view at clip start (${clockLabel(v.clipEnterS)}) — entered before recording`
    : `${hhmmss(v.enteredAt)}  (${clockLabel(v.clipEnterS)})`;
  const exitValue = v.exitCensored
    ? `Still in frame — no exit recorded (in view at ${clockLabel(v.clipLeaveS)})`
    : `${hhmmss(v.leftAt)}  (${clockLabel(v.clipLeaveS)})`;
  const dwellValue = v.entryCensored || v.exitCensored
    ? `≥ ${v.dwellSeconds.toFixed(1)} s (still in view at clip boundary)`
    : `${v.dwellSeconds.toFixed(1)} s`;

  const fields: { label: string; value: string }[] = [
    { label: "Track ID", value: `#${v.trackId}` },
    { label: "Vehicle Type", value: v.cls.toUpperCase() },
    { label: "Entered Frame", value: enteredValue },
    { label: "Exit Time", value: exitValue },
    { label: "Dwell in Frame", value: dwellValue },
    { label: "People in Frame (at entry)", value: v.peopleAtEntry != null ? String(v.peopleAtEntry) : "—" },
    { label: "Vehicles in Frame (at entry)", value: v.vehiclesAtEntry != null ? String(v.vehiclesAtEntry) : "—" },
    { label: "Congestion (at entry)", value: (v.congestionAtEntry ?? "—").toUpperCase() },
    { label: "Plate Captured At", value: v.plateCapturedAt ? hhmmss(v.plateCapturedAt) : "No plate captured" },
    ...(v.mergedCount > 1
      ? [{ label: "Merged Detections", value: `${v.mergedCount} tracks combined (re-acquisitions of one vehicle)` }]
      : []),
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl bg-card border border-border/60 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col fade-in-up">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/40 shrink-0">
          <h2 className="font-mono font-bold text-foreground text-base tracking-tight">Vehicle Detail — Track #{v.trackId}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-accent/50 transition-colors text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-6 space-y-5">
          {/* Identity + images */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="space-y-2">
              <p className="font-mono text-[9px] tracking-[0.18em] uppercase font-semibold text-muted-foreground">Vehicle Crop</p>
              <ImgThumb src={v.cropImg} alt={`Vehicle ${v.trackId}`} size="h-28 w-28" fallback={Car} />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[9px] tracking-[0.18em] uppercase font-semibold text-muted-foreground">Number Plate</p>
              <div className="relative h-28 w-44 rounded-md overflow-hidden border border-border/50 bg-black flex items-center justify-center">
                {v.plateImg ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={v.plateImg} alt={`Plate ${v.trackId}`} className="max-h-full max-w-full object-contain" loading="lazy" />
                ) : (
                  <span className="font-mono text-[10px] text-muted-foreground tracking-widest">NO PLATE</span>
                )}
              </div>
              {v.plateScore != null && (
                <div className="flex items-center gap-2">
                  <div className="w-24 h-1.5 rounded-full bg-muted/40 overflow-hidden">
                    <div className="h-full rounded-full bg-tactical-cyan" style={{ width: `${v.plateScore}%` }} />
                  </div>
                  <span className="font-mono text-[11px] font-bold text-tactical-cyan tabular-nums">{v.plateScore}%</span>
                </div>
              )}
            </div>
          </div>

          {/* Congestion badge */}
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-bold px-2.5 py-1 rounded border tracking-widest ${ccfg.chip}`}>
              <Icon className="h-3 w-3" /> {v.cls.toUpperCase()}
            </span>
            <span className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-bold px-2.5 py-1 rounded border tracking-widest ${ccfg.chip}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${ccfg.dot}`} /> {(v.congestionAtEntry ?? "—").toUpperCase()} TRAFFIC
            </span>
          </div>

          {/* Fields */}
          <div className="rounded-xl border border-border/40 overflow-hidden">
            {fields.map((f, i) => (
              <div key={f.label} className={`flex items-center justify-between gap-3 px-5 py-3 bg-secondary/40 ${i !== fields.length - 1 ? "border-b border-border/30" : ""}`}>
                <span className="font-mono text-[11px] text-muted-foreground">{f.label}</span>
                <span className="font-mono text-[12px] font-semibold text-foreground text-right">{f.value}</span>
              </div>
            ))}
          </div>

          {/* Meta */}
          <div className="rounded-xl border border-border/40 overflow-hidden">
            {[
              { label: "Camera", value: cameraName },
              { label: "Detection Source", value: "AI Vision — plate + track pipeline" },
            ].map(({ label, value }, i, arr) => (
              <div key={label} className={`flex items-center justify-between px-5 py-3 bg-secondary/40 ${i !== arr.length - 1 ? "border-b border-border/30" : ""}`}>
                <span className="font-mono text-[11px] text-muted-foreground">{label}</span>
                <span className="font-mono text-[12px] font-semibold text-foreground text-right">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Detail dialog for a clicked timeline second — shows the frame snapshot state
// plus every vehicle active in the frame at that moment.
function TimelineDetailModal({ row, vehicles, onClose, onPickVehicle }: { row: DetectionTimelineRow; vehicles: DetectionVehicle[]; onClose: () => void; onPickVehicle: (v: DetectionVehicle) => void }) {
  const ccfg = congestionCfg(row.congestion);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const active = vehicles.filter(v => v.clipEnterS <= row.clipS && v.clipLeaveS >= row.clipS);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl bg-card border border-border/60 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col fade-in-up">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/40 shrink-0">
          <h2 className="font-mono font-bold text-foreground text-base tracking-tight">Frame Detail — {hhmmss(row.time)} ({clockLabel(row.clipS)})</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-accent/50 transition-colors text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-6 space-y-5">
          {/* stat tiles */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-border/40 bg-secondary/40 p-4 flex flex-col items-center gap-1">
              <Car className="h-4 w-4 text-tactical-cyan" />
              <span className="font-mono text-2xl font-bold text-foreground tabular-nums">{row.vehicles}</span>
              <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-muted-foreground">Vehicles</span>
            </div>
            <div className="rounded-xl border border-border/40 bg-secondary/40 p-4 flex flex-col items-center gap-1">
              <Users className="h-4 w-4 text-tactical-cyan" />
              <span className="font-mono text-2xl font-bold text-foreground tabular-nums">{row.people}</span>
              <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-muted-foreground">People</span>
            </div>
            <div className={`rounded-xl border p-4 flex flex-col items-center gap-1 ${ccfg.chip}`}>
              <Gauge className="h-4 w-4" />
              <span className="font-mono text-sm font-bold uppercase tabular-nums">{row.congestion}</span>
              <span className="font-mono text-[9px] tracking-[0.15em] uppercase opacity-70">Congestion</span>
            </div>
          </div>

          {/* Meta */}
          <div className="rounded-xl border border-border/40 overflow-hidden">
            {[
              { label: "Timestamp", value: hhmmss(row.time) },
              { label: "Clip Time", value: clockLabel(row.clipS) },
              { label: "Vehicles in Frame", value: String(row.vehicles) },
              { label: "People in Frame", value: String(row.people) },
              { label: "Congestion Level", value: row.congestion.toUpperCase() },
            ].map(({ label, value }, i, arr) => (
              <div key={label} className={`flex items-center justify-between px-5 py-3 bg-secondary/40 ${i !== arr.length - 1 ? "border-b border-border/30" : ""}`}>
                <span className="font-mono text-[11px] text-muted-foreground">{label}</span>
                <span className="font-mono text-[12px] font-semibold text-foreground">{value}</span>
              </div>
            ))}
          </div>

          {/* Vehicles active in this frame */}
          <div className="space-y-2">
            <p className="font-mono text-[9px] tracking-[0.18em] uppercase font-semibold text-muted-foreground">
              Tracked Vehicles In Frame ({active.length})
            </p>
            {active.length === 0 ? (
              <p className="font-mono text-[11px] text-muted-foreground/60">No tracked vehicle recorded at this second.</p>
            ) : (
              <div className="space-y-2">
                {active.map((v) => {
                  const Icon = vehicleIcon(v.cls);
                  return (
                    <button
                      key={v.trackId}
                      onClick={() => onPickVehicle(v)}
                      className="w-full text-left flex items-center gap-3 rounded-lg border border-border/30 hover:border-border/60 bg-secondary/30 hover:bg-secondary/60 transition-colors p-2.5"
                    >
                      <ImgThumb src={v.cropImg} alt={`Vehicle ${v.trackId}`} size="h-11 w-11" fallback={Car} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <Icon className="h-3 w-3 text-tactical-cyan" />
                          <span className="font-mono text-[12px] font-bold text-foreground">Track #{v.trackId}</span>
                          <span className="font-mono text-[9px] text-muted-foreground uppercase">{v.cls}</span>
                        </div>
                        <span className="font-mono text-[9px] text-muted-foreground">Entered {hhmmss(v.enteredAt)} · dwell {v.dwellSeconds.toFixed(0)}s</span>
                      </div>
                      {v.plateImg ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={v.plateImg} alt="plate" className="h-8 rounded border border-border/40 bg-black object-contain" loading="lazy" />
                      ) : (
                        <span className="font-mono text-[8px] text-muted-foreground/60 tracking-widest">NO PLATE</span>
                      )}
                      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/50 shrink-0" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function DatasetLiveView({ camera }: { camera: CameraFeed }) {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);

  // The camera's real detection dataset (vehicles + per-second timeline),
  // code-split and loaded on demand so this route only downloads the one
  // camera's data instead of every camera's dataset at once.
  const [ds, setDs] = useState<DetectionDataset | null>(null);
  useEffect(() => {
    let cancelled = false;
    DATASET_LOADERS[camera.dataset as string]().then((loaded) => {
      if (!cancelled) setDs(loaded);
    });
    return () => { cancelled = true; };
  }, [camera.dataset]);
  const VEHICLES = ds?.vehicles ?? [];
  const TIMELINE = ds?.timeline ?? [];

  const [tab, setTab] = useState<"vehicles" | "timeline">("vehicles");
  const [clipTime, setClipTime] = useState(0);
  const [search, setSearch] = useState("");
  const [selVehicle, setSelVehicle] = useState<DetectionVehicle | null>(null);
  const [selTimeline, setSelTimeline] = useState<DetectionTimelineRow | null>(null);

  // Advance the reveal clock from the video (integer seconds to limit churn).
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const onTime = () => setClipTime(Math.floor(el.currentTime));
    el.addEventListener("timeupdate", onTime);
    el.addEventListener("seeked", onTime);
    return () => {
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("seeked", onTime);
    };
  }, []);

  const cameraName = `${camera.id} · ${camera.name}`;
  const q = search.trim().toLowerCase();

  // Vehicles revealed so far (newest entry first).
  const revealedVehicles = useMemo(
    () =>
      VEHICLES
        .filter(v => v.clipEnterS <= clipTime)
        .sort((a, b) => b.clipEnterS - a.clipEnterS),
    [clipTime]
  );
  const vehicleRows = q === ""
    ? revealedVehicles
    : revealedVehicles.filter(v =>
        String(v.trackId).includes(q) ||
        v.cls.toLowerCase().includes(q) ||
        (v.congestionAtEntry ?? "").toLowerCase().includes(q) ||
        hhmmss(v.enteredAt).includes(q) ||
        (v.plateImg ? "plate".includes(q) : "no plate".includes(q))
      );

  // Timeline rows revealed so far (newest second first), capped for render.
  const revealedTimeline = useMemo(() => {
    const rows = TIMELINE.filter(r => r.clipS <= clipTime);
    return rows.slice(-600).reverse();
  }, [clipTime]);
  const timelineRows = q === ""
    ? revealedTimeline
    : revealedTimeline.filter(r =>
        hhmmss(r.time).includes(q) ||
        r.congestion.toLowerCase().includes(q) ||
        String(r.vehicles).includes(q) ||
        String(r.people).includes(q)
      );

  const platesRead = revealedVehicles.filter(v => v.plateImg).length;

  return (
    <div className="flex h-[calc(100vh-5rem)] -m-4 flex-col bg-background">
      {/* ── HEADER ── */}
      <div className="h-14 shrink-0 px-4 md:px-6 flex items-center justify-between border-b border-border/50 bg-card/40 backdrop-blur">
        <div className="flex items-center gap-3 min-w-0">
          <button onClick={() => router.push("/dashboard/live-monitoring")} className="p-1.5 rounded-md hover:bg-accent/50 transition-colors text-muted-foreground hover:text-foreground shrink-0">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-2 w-2 rounded-full bg-tactical-red blink shrink-0" />
            <h1 className="text-sm md:text-base font-bold tracking-tight truncate">{camera.id} · {camera.name}</h1>
          </div>
        </div>
        <div className="flex items-center gap-3 md:gap-4 shrink-0">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md bg-tactical-cyan/10 border border-tactical-cyan/30 text-tactical-cyan">
            <Car className="h-3.5 w-3.5" />
            <span className="font-mono text-[10px] font-bold tracking-wider tabular-nums">{revealedVehicles.length} VEHICLES</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md bg-tactical-green/10 border border-tactical-green/30 text-tactical-green">
            <ScanLine className="h-3.5 w-3.5" />
            <span className="font-mono text-[10px] font-bold tracking-wider tabular-nums">{platesRead} PLATES</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-tactical-red/15 border border-tactical-red/40 text-tactical-red">
            <div className="h-2 w-2 rounded-full bg-tactical-red blink" />
            <span className="font-mono text-[10px] font-bold tracking-widest leading-none">THREATCON: BRAVO</span>
          </div>
        </div>
      </div>

      {/* ── BODY: table left, video right ── */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        {/* LEFT — data panel */}
        <div className="flex-1 min-w-0 flex flex-col border-b lg:border-b-0 lg:border-r border-border/50">
          {/* Tabs */}
          <div className="shrink-0 flex items-center gap-1 px-3 pt-2 border-b border-border/40 bg-secondary/20">
            {([
              { id: "vehicles", label: "Vehicles", Icon: Car, count: revealedVehicles.length },
              { id: "timeline", label: "Timeline", Icon: Clock, count: revealedTimeline.length },
            ] as const).map(({ id, label, Icon, count }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`flex items-center gap-1.5 px-3 py-2 font-mono text-[11px] font-bold tracking-wider rounded-t-md border-b-2 transition-colors ${
                  tab === id
                    ? "border-tactical-cyan text-tactical-cyan bg-tactical-cyan/[0.06]"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
                <span className="font-mono text-[9px] px-1.5 py-0.5 rounded border border-border/50 bg-background/50 tabular-nums">{count}</span>
              </button>
            ))}
          </div>

          {/* Toolbar */}
          <div className="shrink-0 px-4 py-2 flex items-center gap-3 border-b border-border/40 bg-secondary/10">
            <div className="flex items-center gap-2 shrink-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tactical-cyan/60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-tactical-cyan" />
              </span>
              <span className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase font-bold hidden sm:inline">
                {tab === "vehicles" ? "Detected Vehicles" : "Per-Second Timeline"}
              </span>
            </div>
            <div className="relative flex-1 max-w-[280px]">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={tab === "vehicles" ? "Search track, type, time…" : "Search time, congestion…"}
                className="w-full bg-background/50 border border-border/60 rounded-md pl-8 pr-3 py-1.5 text-xs font-mono focus:outline-none focus:border-tactical-cyan/50 transition-colors"
              />
            </div>
            <div className="items-center gap-1.5 text-tactical-green ml-auto shrink-0 hidden lg:flex">
              <Radio className="h-3.5 w-3.5" />
              <span className="font-mono text-[9px] tracking-wider tabular-nums">CLIP {clockLabel(clipTime)}</span>
            </div>
          </div>

          {/* Table area */}
          <div className="flex-1 overflow-y-auto">
            {revealedVehicles.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground/40 p-6">
                <Cctv className="h-8 w-8 mb-2 animate-pulse" />
                <span className="font-mono text-[10px] tracking-[0.2em] font-bold">INITIALISING FEED…</span>
              </div>
            ) : tab === "vehicles" ? (
              vehicleRows.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground/40 p-6">
                  <Search className="h-8 w-8 mb-2" />
                  <span className="font-mono text-[10px] tracking-[0.2em] font-bold text-center">NO MATCHING VEHICLES</span>
                </div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead className="sticky top-0 bg-secondary/50 backdrop-blur z-10 border-b border-border/40">
                    <tr>
                      <th className="px-4 py-3 font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase font-bold">Vehicle</th>
                      <th className="px-3 py-3 font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase font-bold hidden md:table-cell">Plate</th>
                      <th className="px-3 py-3 font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase font-bold hidden sm:table-cell">People</th>
                      <th className="px-3 py-3 font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase font-bold hidden lg:table-cell">Dwell</th>
                      <th className="px-4 py-3 font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase font-bold text-right">Entered</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vehicleRows.map((v) => {
                      const Icon = vehicleIcon(v.cls);
                      const isNew = v.clipEnterS === revealedVehicles[0]?.clipEnterS;
                      return (
                        <tr
                          key={v.trackId}
                          onClick={() => setSelVehicle(v)}
                          className={`border-b border-border/20 hover:bg-secondary/50 cursor-pointer transition-colors ${isNew ? "bg-tactical-cyan/[0.06]" : ""}`}
                        >
                          {/* Vehicle */}
                          <td className="px-4 py-2.5">
                            <div className="flex items-center gap-3 min-w-0">
                              <ImgThumb src={v.cropImg} alt={`Vehicle ${v.trackId}`} size="h-10 w-10" fallback={Car} />
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <Icon className="h-3 w-3 text-tactical-cyan shrink-0" />
                                  <span className="font-mono text-[12px] font-bold text-foreground truncate">Track #{v.trackId}</span>
                                </div>
                                <div className="font-mono text-[9px] text-muted-foreground truncate uppercase">{v.cls}</div>
                              </div>
                            </div>
                          </td>
                          {/* Plate */}
                          <td className="px-3 py-2.5 hidden md:table-cell">
                            {v.plateImg ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={v.plateImg} alt="plate" className="h-7 rounded border border-border/40 bg-black object-contain" loading="lazy" />
                            ) : (
                              <span className="font-mono text-[9px] text-muted-foreground/60 tracking-widest">—</span>
                            )}
                          </td>
                          {/* People */}
                          <td className="px-3 py-2.5 hidden sm:table-cell">
                            <div className="flex items-center gap-1.5 text-muted-foreground">
                              <Users className="h-3 w-3" />
                              <span className="font-mono text-[11px] tabular-nums">{v.peopleAtEntry ?? "—"}</span>
                            </div>
                          </td>
                          {/* Dwell (≥ when the track is still in view at a clip boundary) */}
                          <td className="px-3 py-2.5 hidden lg:table-cell">
                            <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
                              {v.entryCensored || v.exitCensored ? "≥" : ""}{v.dwellSeconds.toFixed(0)}s
                            </span>
                          </td>
                          {/* Entered */}
                          <td className="px-4 py-2.5 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <span className="font-mono text-[10px] text-muted-foreground tabular-nums">{hhmmss(v.enteredAt)}</span>
                              <ChevronRight className="h-3 w-3 text-muted-foreground/50" />
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )
            ) : (
              // ── Timeline tab ──
              timelineRows.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground/40 p-6">
                  <Search className="h-8 w-8 mb-2" />
                  <span className="font-mono text-[10px] tracking-[0.2em] font-bold text-center">NO MATCHING FRAMES</span>
                </div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead className="sticky top-0 bg-secondary/50 backdrop-blur z-10 border-b border-border/40">
                    <tr>
                      <th className="px-4 py-3 font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase font-bold">Time</th>
                      <th className="px-3 py-3 font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase font-bold">Vehicles</th>
                      <th className="px-3 py-3 font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase font-bold">People</th>
                      <th className="px-4 py-3 font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase font-bold text-right">Congestion</th>
                    </tr>
                  </thead>
                  <tbody>
                    {timelineRows.map((r) => {
                      const ccfg = congestionCfg(r.congestion);
                      const isNew = r.clipS === revealedTimeline[0]?.clipS;
                      return (
                        <tr
                          key={r.clipS}
                          onClick={() => setSelTimeline(r)}
                          className={`border-b border-border/20 hover:bg-secondary/50 cursor-pointer transition-colors ${isNew ? "bg-tactical-cyan/[0.06]" : ""}`}
                        >
                          <td className="px-4 py-2.5">
                            <div className="flex flex-col">
                              <span className="font-mono text-[12px] font-bold text-foreground tabular-nums">{hhmmss(r.time)}</span>
                              <span className="font-mono text-[9px] text-muted-foreground tabular-nums">clip {clockLabel(r.clipS)}</span>
                            </div>
                          </td>
                          <td className="px-3 py-2.5">
                            <div className="flex items-center gap-1.5 text-muted-foreground">
                              <Car className="h-3 w-3" />
                              <span className="font-mono text-[11px] tabular-nums">{r.vehicles}</span>
                            </div>
                          </td>
                          <td className="px-3 py-2.5">
                            <div className="flex items-center gap-1.5 text-muted-foreground">
                              <Users className="h-3 w-3" />
                              <span className="font-mono text-[11px] tabular-nums">{r.people}</span>
                            </div>
                          </td>
                          <td className="px-4 py-2.5 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <span className={`inline-flex items-center gap-1 font-mono text-[9px] font-bold px-1.5 py-0.5 rounded border tracking-widest ${ccfg.chip}`}>
                                <span className={`h-1.5 w-1.5 rounded-full ${ccfg.dot}`} /> {r.congestion.toUpperCase()}
                              </span>
                              <ChevronRight className="h-3 w-3 text-muted-foreground/50" />
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )
            )}
          </div>
        </div>

        {/* RIGHT — live video */}
        <div className="w-full lg:w-[44%] lg:max-w-[760px] shrink-0 bg-black relative flex items-center justify-center min-h-[260px]">
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded bg-black/60 border border-white/10 backdrop-blur-md pointer-events-none">
            <div className="h-2 w-2 rounded-full bg-tactical-red blink" />
            <span className="font-mono text-[10px] md:text-xs font-bold text-white tracking-widest">{camera.id} · LIVE</span>
          </div>

          <video
            ref={videoRef}
            src={camera.detectionSrc ?? camera.src}
            autoPlay loop muted playsInline
            className="w-full h-full max-h-[calc(100vh-8rem)] object-contain pointer-events-none"
          />

          <div className="absolute bottom-5 left-5 z-20 flex flex-wrap items-center gap-2 md:gap-3 pointer-events-none">
            <div className="px-3 py-2 bg-black/60 border border-tactical-green/30 backdrop-blur-md rounded">
              <span className="font-mono text-[9px] text-tactical-green block mb-0.5">STATUS</span>
              <span className="font-mono text-[10px] text-white font-bold tracking-widest">DETECTION</span>
            </div>
            <div className="px-3 py-2 bg-black/60 border border-white/10 backdrop-blur-md rounded hidden sm:block">
              <span className="font-mono text-[9px] text-white/50 block mb-0.5">CLIP TIME</span>
              <span className="font-mono text-[10px] text-white font-bold tracking-widest tabular-nums">{clockLabel(clipTime)}</span>
            </div>
            <div className="px-3 py-2 bg-black/60 border border-white/10 backdrop-blur-md rounded hidden sm:block">
              <span className="font-mono text-[9px] text-white/50 block mb-0.5">PLATE PIPELINE</span>
              <span className="font-mono text-[10px] text-white font-bold tracking-widest">ACTIVE</span>
            </div>
          </div>

          <div className="absolute inset-0 z-10 pointer-events-none opacity-20 bg-[linear-gradient(rgba(0,255,157,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,157,0.1)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
        </div>
      </div>

      {/* ── DIALOGS ── */}
      {selVehicle && (
        <VehicleDetailModal v={selVehicle} cameraName={cameraName} onClose={() => setSelVehicle(null)} />
      )}
      {selTimeline && (
        <TimelineDetailModal
          row={selTimeline}
          vehicles={VEHICLES}
          onClose={() => setSelTimeline(null)}
          onPickVehicle={(v) => { setSelTimeline(null); setSelVehicle(v); }}
        />
      )}
    </div>
  );
}

export default function CameraLiveViewPage() {
  const params = useParams();
  const router = useRouter();
  const camId = String(params.camId);
  const camera = getCameraById(camId);

  if (!camera) {
    return (
      <div className="flex h-[calc(100vh-5rem)] -m-4 flex-col items-center justify-center gap-4 bg-background text-muted-foreground">
        <Cctv className="h-10 w-10" />
        <p className="font-mono text-sm">Camera <span className="text-foreground font-bold">{camId}</span> not found.</p>
        <button onClick={() => router.push("/dashboard/live-monitoring")} className="font-mono text-xs px-4 py-2 rounded-md border border-border/60 hover:bg-accent/40 transition-colors">
          ← Back to Live Monitoring
        </button>
      </div>
    );
  }

  if (camera.dataset) return <DatasetLiveView camera={camera} />;
  return <SyntheticLiveView camera={camera} />;
}
