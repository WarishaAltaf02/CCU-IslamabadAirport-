// Generic transform for one detection camera segment.
//
// Usage: node scripts/build-detection-dataset.js <CAM_KEY> "<INPUT_DIR>"
//
//   CAM_KEY    lowercase key for this segment, e.g. d1h1 (D1 hour 1)
//   INPUT_DIR  the unzipped segment folder containing phase1.json, crops/, plates/
//
// Joins phase1.json / crops.json / plates.json on track_id, copies the
// referenced images into public/detections/<CAM_KEY>/, dedupes near-duplicate
// tracks by crop appearance (the tracker re-acquiring the same vehicle under a
// new id), and emits lib/live-monitoring/<CAM_KEY>-dataset.ts.
//
// ffmpeg must be installed for the near-duplicate merge; without it the merge
// step just throws (all other camera types run fine either way). Plate-less /
// count-only segments are fine — plates/ can be absent entirely.
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const REPO = path.join(__dirname, "..");

const camKey = process.argv[2];
const inputDir = process.argv[3];
if (!camKey || !inputDir) {
  console.error("usage: node scripts/build-detection-dataset.js <CAM_KEY> \"<INPUT_DIR>\"");
  process.exit(1);
}

const SRC = path.resolve(inputDir);
const OUT_CROPS = path.join(REPO, `public/detections/${camKey}/crops`);
const OUT_PLATES = path.join(REPO, `public/detections/${camKey}/plates`);
const OUT_TS = path.join(REPO, `lib/live-monitoring/${camKey}-dataset.ts`);
fs.mkdirSync(OUT_CROPS, { recursive: true });
fs.mkdirSync(OUT_PLATES, { recursive: true });

const phase1Path = path.join(SRC, "phase1.json");
if (!fs.existsSync(phase1Path)) {
  console.error(`missing phase1.json in ${SRC}`);
  process.exit(1);
}
const phase1Raw = JSON.parse(fs.readFileSync(phase1Path, "utf8"));
// The pipeline wraps the payload under the segment's own name — don't assume
// it matches CAM_KEY or the folder name, just take whatever key is there.
const CAM = Object.keys(phase1Raw)[0];
const phase = phase1Raw[CAM];

const CLIP_LEN = phase.seconds_processed;
const CROP_SRC_DIR = path.join(SRC, "crops", CAM, "vehicle");
const cropsJsonPath = path.join(SRC, "crops", CAM, "crops.json");
const cropsJson = fs.existsSync(cropsJsonPath) ? JSON.parse(fs.readFileSync(cropsJsonPath, "utf8")) : { crops: {} };

const PLATE_SRC_DIR = path.join(SRC, "plates", CAM);
const platesJsonPath = path.join(SRC, "plates", CAM, "plates.json");
const platesJson = fs.existsSync(platesJsonPath) ? JSON.parse(fs.readFileSync(platesJsonPath, "utf8")) : { plates: [] };

const base = (p) => (p ? String(p).split(/[\\/]/).pop() : null);

const plateByTrack = {};
for (const pl of platesJson.plates || []) plateByTrack[pl.track_id] = pl;
const timelineByClipS = {};
for (const t of phase.timeline || []) timelineByClipS[Math.round(t.clip_s)] = t;

function copyIfExists(srcDir, name, destDir) {
  if (!name) return null;
  const src = path.join(srcDir, name);
  if (!fs.existsSync(src)) return null;
  fs.copyFileSync(src, path.join(destDir, name));
  return name;
}
function bestCrop(trackId) {
  const list = (cropsJson.crops && cropsJson.crops[String(trackId)]) || [];
  for (const c of list) {
    const name = base(c.path);
    if (name && fs.existsSync(path.join(CROP_SRC_DIR, name))) return name;
  }
  return null;
}

// ── 1. one record per raw track ─────────────────────────────────────────────
const raw = [];
for (const tr of phase.log || []) {
  const id = tr.track_id;
  const cropName = bestCrop(id);
  copyIfExists(CROP_SRC_DIR, cropName, OUT_CROPS);
  const pl = plateByTrack[id] || null;
  const plateName = pl ? base(pl.plate_crop) : null;
  copyIfExists(PLATE_SRC_DIR, plateName, OUT_PLATES);
  const tl = timelineByClipS[Math.round(tr.first_s)] || null;
  const entryCensored = !!tr.censored && tr.first_s <= 1.0;
  const exitCensored = !!tr.censored && CLIP_LEN - tr.last_s <= 1.5;
  raw.push({
    trackId: id, cls: tr.class,
    enteredAt: tr.first_time, leftAt: tr.last_time,
    clipEnterS: Number(tr.first_s.toFixed(2)), clipLeaveS: Number(tr.last_s.toFixed(2)),
    dwellSeconds: Number(tr.elapsed_s.toFixed(1)),
    censored: !!tr.censored, entryCensored, exitCensored,
    peopleAtEntry: tl ? tl.people_present : null,
    vehiclesAtEntry: tl ? tl.vehicles_present : null,
    congestionAtEntry: tl ? tl.congestion : null,
    cropName, plateName,
    plateScore: pl ? Number((pl.plate_score * 100).toFixed(0)) : null,
    plateCapturedAt: pl ? pl.captured_time : null,
  });
}

// ── 2. perceptual-hash crops, cluster near-duplicates ───────────────────────
function grayPx(file, w, h) {
  const buf = execSync(`ffmpeg -v error -i "${file}" -vf "scale=${w}:${h},format=gray" -f rawvideo -`, { maxBuffer: 1 << 24 });
  return Array.from(buf);
}
function aHashBits(px) { const m = px.reduce((a, b) => a + b, 0) / px.length; return px.map((v) => (v > m ? 1 : 0)); }
function dHashBits(file) {
  const px = grayPx(file, 9, 8); const bits = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) bits.push(px[r * 9 + c] < px[r * 9 + c + 1] ? 1 : 0);
  return bits;
}
function ham(a, b) { let d = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++; return d; }

const TD = 12, TA = 8;
const H = {};
for (const v of raw) {
  if (!v.cropName) continue;
  const f = path.join(OUT_CROPS, v.cropName);
  if (fs.existsSync(f)) H[v.trackId] = { d: dHashBits(f), a: aHashBits(grayPx(f, 8, 8)) };
}
const parent = {};
raw.forEach((v) => (parent[v.trackId] = v.trackId));
const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
const uni = (a, b) => { parent[find(a)] = find(b); };
for (let i = 0; i < raw.length; i++) {
  for (let j = i + 1; j < raw.length; j++) {
    const A = raw[i], B = raw[j];
    if (A.cls !== B.cls || !H[A.trackId] || !H[B.trackId]) continue;
    if (ham(H[A.trackId].d, H[B.trackId].d) <= TD || ham(H[A.trackId].a, H[B.trackId].a) <= TA) uni(A.trackId, B.trackId);
  }
}
const groups = {};
for (const v of raw) (groups[find(v.trackId)] ??= []).push(v);

// ── 3. merge each cluster ────────────────────────────────────────────────────
const cropWeb = (n) => (n ? `/detections/${camKey}/crops/${n}` : null);
const plateWeb = (n) => (n ? `/detections/${camKey}/plates/${n}` : null);
const merged = Object.values(groups).map((g) => {
  g.sort((a, b) => a.clipEnterS - b.clipEnterS);
  const first = g[0];
  const last = g.reduce((m, v) => (v.clipLeaveS > m.clipLeaveS ? v : m), g[0]);
  const withPlate = g.filter((v) => v.plateName).sort((a, b) => (b.plateScore ?? -1) - (a.plateScore ?? -1));
  const bestPlate = withPlate[0] || null;
  const cropSrc = bestPlate || g.reduce((m, v) => (v.dwellSeconds > m.dwellSeconds ? v : m), g[0]);
  const tl = timelineByClipS[Math.round(first.clipEnterS)] || null;
  return {
    trackId: first.trackId, cls: first.cls,
    enteredAt: first.enteredAt, leftAt: last.leftAt,
    clipEnterS: first.clipEnterS, clipLeaveS: last.clipLeaveS,
    dwellSeconds: Number((last.clipLeaveS - first.clipEnterS).toFixed(1)),
    censored: first.entryCensored || last.exitCensored,
    entryCensored: first.entryCensored, exitCensored: last.exitCensored,
    peopleAtEntry: tl ? tl.people_present : first.peopleAtEntry,
    vehiclesAtEntry: tl ? tl.vehicles_present : first.vehiclesAtEntry,
    congestionAtEntry: tl ? tl.congestion : first.congestionAtEntry,
    cropImg: cropWeb(cropSrc.cropName),
    plateImg: plateWeb(bestPlate ? bestPlate.plateName : null),
    plateScore: bestPlate ? bestPlate.plateScore : null,
    plateCapturedAt: bestPlate ? bestPlate.plateCapturedAt : null,
    mergedCount: g.length, mergedIds: g.map((v) => v.trackId).sort((a, b) => a - b),
  };
}).sort((a, b) => a.clipEnterS - b.clipEnterS);

// ── 4. prune unreferenced images ─────────────────────────────────────────────
const keepCrops = new Set(merged.map((v) => base(v.cropImg)).filter(Boolean));
const keepPlates = new Set(merged.map((v) => base(v.plateImg)).filter(Boolean));
for (const f of fs.readdirSync(OUT_CROPS)) if (!keepCrops.has(f)) fs.unlinkSync(path.join(OUT_CROPS, f));
for (const f of fs.readdirSync(OUT_PLATES)) if (!keepPlates.has(f)) fs.unlinkSync(path.join(OUT_PLATES, f));

const timeline = (phase.timeline || []).map((t) => ({
  clipS: Number(t.clip_s.toFixed(0)), time: t.time,
  vehicles: t.vehicles_present, people: t.people_present, congestion: t.congestion || "light",
}));
const stats = {
  framesTotal: phase.frames_total, fps: phase.fps_video, secondsProcessed: phase.seconds_processed,
  vehiclesRaw: raw.length, vehiclesTotal: merged.length,
  platesFound: merged.filter((v) => v.plateImg).length,
  congestion: phase.congestion || null, dwell: phase.dwell || null,
};

const P = camKey.toUpperCase().replace(/[^A-Z0-9]/g, "_");
const header = `// AUTO-GENERATED by scripts/build-detection-dataset.js ${camKey} — do not edit by hand.
// Real detection data for camera ${camKey.toUpperCase()} (${CAM}), joined from
// phase1.json (tracks + per-second timeline), crops.json and plates.json.
// Near-duplicate tracks (same vehicle re-acquired under a new id) are merged by
// crop-appearance similarity. Image paths point at public/detections/${camKey}/.
import type { DetectionVehicle, DetectionTimelineRow, DetectionStats } from "./detection-types";
`;
const bodyOut =
  header +
  `\nexport const ${P}_STATS: DetectionStats = ${JSON.stringify(stats, null, 2)};\n` +
  `\nexport const ${P}_VEHICLES: DetectionVehicle[] = ${JSON.stringify(merged, null, 2)};\n` +
  `\nexport const ${P}_TIMELINE: DetectionTimelineRow[] = ${JSON.stringify(timeline)};\n`;
fs.writeFileSync(OUT_TS, bodyOut);

console.log(`[${camKey}] raw tracks: ${raw.length} -> deduped vehicles: ${merged.length} (${raw.length - merged.length} merged)`);
for (const v of merged.filter((v) => v.mergedCount > 1))
  console.log(`   keep #${v.trackId} ${v.cls} from ${v.mergedCount} tracks [${v.mergedIds.join(", ")}]`);
console.log(`   with plate: ${merged.filter((v) => v.plateImg).length} | crops: ${fs.readdirSync(OUT_CROPS).length} | plates: ${fs.readdirSync(OUT_PLATES).length}`);
console.log(`   wrote ${OUT_TS}`);
