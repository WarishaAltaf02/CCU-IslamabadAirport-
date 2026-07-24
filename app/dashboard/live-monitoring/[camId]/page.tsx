"use client";

import { useState, useEffect, useRef } from "react";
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
  Briefcase,
  Box,
  X,
  Cctv,
  type LucideIcon,
} from "lucide-react";
import { getCameraById } from "@/lib/live-monitoring-cameras";
import {
  buildRoster,
  type Detection,
  type DetectionType,
  type DetectionFlag,
} from "@/lib/live-monitoring-detections";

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

// ── Detail dialog — complete details for a clicked row ──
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

export default function CameraLiveViewPage() {
  const params = useParams();
  const router = useRouter();
  const camId = String(params.camId);
  const camera = getCameraById(camId);

  const [detections, setDetections] = useState<Detection[]>([]);
  const [selected, setSelected] = useState<Detection | null>(null);
  const [search, setSearch] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!camera) return;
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
  }, [camId, camera]);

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
            <div className="flex items-center gap-1.5 text-tactical-green ml-auto shrink-0 hidden lg:flex">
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
