// ─────────────────────────────────────────────────────────────────────────────
// AI-detection feed for the Surveillance camera dialog.
//
// The identity pools below are STATIC mock data, but detections are generated
// as a live, growing feed: while a camera video plays, buildDetection() is
// called on an interval to emit a new "detected object" (person / vehicle /
// baggage / object) with a realistic identity and a snapshot cropped from the
// live video frame. Swapping buildDetection() for a real inference stream later
// requires no change to the UI that consumes Detection.
// ─────────────────────────────────────────────────────────────────────────────

export type DetectionType = "person" | "vehicle" | "baggage" | "object";

export type DetectionFlag = "normal" | "watch" | "alert";

export interface DetectionField {
  label: string;
  value: string;
}

/** A specific security alert raised against a detection (ECL hit, stolen
 *  vehicle, unattended baggage, …). Null when the subject is cleared. */
export interface DetectionAlert {
  /** Short code shown as a badge, e.g. "ECL", "STOLEN-VEHICLE" */
  code: string;
  /** Human label, e.g. "Exit Control List Hit" */
  label: string;
  /** watch → amber (review), alert → red (immediate) */
  severity: Exclude<DetectionFlag, "normal">;
  /** Why the alert fired */
  reason: string;
  /** Recommended operator action */
  action: string;
}

export interface Detection {
  /** Stable track id assigned at spawn, e.g. "DET-0007" */
  id: string;
  type: DetectionType;
  /** Primary label — person name, vehicle plate, or object name */
  title: string;
  /** Secondary label — "CNIC 61101-…", "White Toyota Corolla", category, … */
  subtitle: string;
  confidence: number;
  /** normal → green, watch → amber, alert → red */
  flag: DetectionFlag;
  /** HH:MM:SS assigned when the detection was emitted */
  timestamp: string;
  /** JPEG data-URI cropped from the live video frame (null → icon fallback) */
  snapshot: string | null;
  /** Detail rows rendered when the card is expanded */
  fields: DetectionField[];
  /** Security alert raised against this detection, or null if cleared */
  alert: DetectionAlert | null;
}

// ── Identity pools (static) ─────────────────────────────────────────────────

interface PersonTemplate {
  name: string;
  idLabel: "CNIC" | "Passport";
  idValue: string;
  gender: string;
  age: number;
  nationality: string;
}

const PERSON_POOL: PersonTemplate[] = [
  { name: "Imran Haider",     idLabel: "CNIC",     idValue: "61101-4471829-5", gender: "Male",   age: 34, nationality: "Pakistan" },
  { name: "Ayesha Siddiqui",  idLabel: "CNIC",     idValue: "42201-7788341-2", gender: "Female", age: 29, nationality: "Pakistan" },
  { name: "Bilal Ahmed Khan", idLabel: "CNIC",     idValue: "35202-1029384-7", gender: "Male",   age: 41, nationality: "Pakistan" },
  { name: "Fatima Zahra",     idLabel: "CNIC",     idValue: "61101-9911223-4", gender: "Female", age: 26, nationality: "Pakistan" },
  { name: "Usman Tariq",      idLabel: "CNIC",     idValue: "37405-5567120-9", gender: "Male",   age: 38, nationality: "Pakistan" },
  { name: "Sana Malik",       idLabel: "CNIC",     idValue: "42101-3344556-1", gender: "Female", age: 32, nationality: "Pakistan" },
  { name: "Zainab Noor",      idLabel: "CNIC",     idValue: "61201-6650091-8", gender: "Female", age: 23, nationality: "Pakistan" },
  { name: "Kamran Shah",      idLabel: "CNIC",     idValue: "17301-2237781-3", gender: "Male",   age: 52, nationality: "Pakistan" },
  { name: "Abdullah Yousaf",  idLabel: "CNIC",     idValue: "33100-8891234-6", gender: "Male",   age: 28, nationality: "Pakistan" },
  { name: "Nadia Iqbal",      idLabel: "CNIC",     idValue: "42000-5512309-0", gender: "Female", age: 35, nationality: "Pakistan" },
  { name: "Daniyal Raza",     idLabel: "CNIC",     idValue: "61101-7743210-1", gender: "Male",   age: 45, nationality: "Pakistan" },
  { name: "John Whitaker",    idLabel: "Passport", idValue: "GBR-508213",      gender: "Male",   age: 47, nationality: "United Kingdom" },
  { name: "Li Wei",           idLabel: "Passport", idValue: "CHN-771290",      gender: "Male",   age: 36, nationality: "China" },
  { name: "Ahmed Al-Rashid",  idLabel: "Passport", idValue: "ARE-330187",      gender: "Male",   age: 44, nationality: "United Arab Emirates" },
  { name: "Hiroshi Tanaka",   idLabel: "Passport", idValue: "JPN-449021",      gender: "Male",   age: 39, nationality: "Japan" },
  { name: "Maria Gonzalez",   idLabel: "Passport", idValue: "ESP-118273",      gender: "Female", age: 31, nationality: "Spain" },
];

interface VehicleTemplate {
  plate: string;
  make: string;
  colour: string;
  owner: string;
  type: string;
}

const VEHICLE_POOL: VehicleTemplate[] = [
  { plate: "ISB-8842",  make: "Toyota Corolla", colour: "White",  owner: "Imran Haider",     type: "Sedan" },
  { plate: "RIA-2290",  make: "Honda CR-V",     colour: "Silver", owner: "Bilal Ahmed Khan", type: "SUV" },
  { plate: "LEB-1123",  make: "Suzuki Cultus",  colour: "Yellow", owner: "Metro Cab Co.",    type: "Taxi" },
  { plate: "APG-9021",  make: "Toyota Hilux",   colour: "Grey",   owner: "ASF Logistics",    type: "Pickup" },
  { plate: "ISB-5567",  make: "Kia Sportage",   colour: "Black",  owner: "Usman Tariq",      type: "SUV" },
  { plate: "GSE-4471",  make: "Baggage Tug",    colour: "Yellow", owner: "Airport GSE",      type: "Ground Vehicle" },
  { plate: "ISB-3310",  make: "Honda City",     colour: "White",  owner: "Sana Malik",       type: "Sedan" },
  { plate: "RWP-7788",  make: "Suzuki Bolan",   colour: "White",  owner: "Cargo Movers",     type: "Van" },
];

interface BaggageTemplate {
  label: string;
  category: string;
  size: string;
}

const BAGGAGE_POOL: BaggageTemplate[] = [
  { label: "Cabin Trolley",    category: "Cabin Luggage",   size: "Medium" },
  { label: "Checked Suitcase", category: "Checked Luggage", size: "Large" },
  { label: "Backpack",         category: "Personal Bag",    size: "Small" },
  { label: "Duffel Bag",       category: "Soft Luggage",    size: "Large" },
];

interface ObjectTemplate {
  label: string;
  detail: string;
}

const OBJECT_POOL: ObjectTemplate[] = [
  { label: "Fallen Baggage",  detail: "Off-conveyor item" },
  { label: "Debris on Track", detail: "Transit floor obstruction" },
  { label: "Signal Artifact", detail: "Stream corruption" },
];

const DIRECTIONS = ["Northbound", "Southbound", "Eastbound", "Westbound", "Toward Gate", "Toward Exit"];

// ── Alert catalogue (per subject type, keyed by severity) ────────────────────
// These are the security alerts the system can raise against a detection:
// ECL (Exit Control List) hits, stolen vehicles, watchlist/BOLO matches,
// unauthorized entry, unattended baggage, and so on.

type AlertCatalogue = Record<Exclude<DetectionFlag, "normal">, DetectionAlert[]>;

const PERSON_ALERTS: AlertCatalogue = {
  alert: [
    { code: "ECL",          label: "Exit Control List Hit", severity: "alert", reason: "Subject matches an active Exit Control List (ECL) record — barred from international departure.", action: "Detain subject discreetly and notify the FIA immigration desk immediately." },
    { code: "WATCHLIST",    label: "Security Watchlist (BOLO)", severity: "alert", reason: "Facial-recognition match against an active BOLO security watchlist.", action: "Dispatch the nearest unit to intercept and verify the subject's identity." },
    { code: "UNAUTH-ENTRY", label: "Unauthorized Entry", severity: "alert", reason: "Subject entered a restricted zone without valid access credentials (tailgating detected).", action: "Lock down the zone and dispatch the Quick Reaction Force." },
  ],
  watch: [
    { code: "LOITERING",   label: "Suspicious Loitering", severity: "watch", reason: "Prolonged dwell near a restricted access point without badging in.", action: "Send a patrol unit to observe and verify credentials." },
    { code: "IMMIGRATION", label: "Immigration Review Flag", severity: "watch", reason: "Travel document flagged for secondary review.", action: "Refer the subject to immigration secondary inspection." },
  ],
};

const VEHICLE_ALERTS: AlertCatalogue = {
  alert: [
    { code: "STOLEN-VEHICLE", label: "Stolen Vehicle", severity: "alert", reason: "Number plate matches a reported stolen-vehicle record (Excise & Taxation database).", action: "Do not approach. Alert law-enforcement and cordon the airside exit." },
    { code: "UNAUTH-VEHICLE", label: "Unauthorized Vehicle", severity: "alert", reason: "No valid airside/apron permit is on record for this vehicle.", action: "Deny entry and escort the vehicle off airside." },
  ],
  watch: [
    { code: "PERMIT-REVIEW", label: "Permit Under Review", severity: "watch", reason: "Vehicle permit is expired or pending renewal.", action: "Hold at barrier and verify permit status with the pass office." },
  ],
};

const BAGGAGE_ALERTS: AlertCatalogue = {
  alert: [
    { code: "UNATTENDED-BAG", label: "Unattended Baggage", severity: "alert", reason: "Item has been stationary for over 5 minutes with no owner within 5 m.", action: "Cordon the area and dispatch the explosive-disposal unit." },
  ],
  watch: [
    { code: "LEFT-ITEM", label: "Possible Left Item", severity: "watch", reason: "Item stationary with no clear owner association.", action: "Monitor and page a handler to confirm ownership." },
  ],
};

const OBJECT_ALERTS: AlertCatalogue = {
  alert: [
    { code: "CAMERA-FAULT", label: "Camera Feed Fault", severity: "alert", reason: "Video stream corruption or hardware communication loss detected.", action: "Restart the camera controller and dispatch a systems engineer." },
    { code: "OBSTRUCTION",  label: "Track Obstruction", severity: "alert", reason: "Object obstructing a restricted transit path.", action: "Halt the conveyor feed and dispatch a handler to clear the obstruction." },
  ],
  watch: [
    { code: "ANOMALY", label: "Scene Anomaly", severity: "watch", reason: "Unclassified anomaly detected in the monitored area.", action: "Flag for operator review." },
  ],
};

const ALERTS_BY_TYPE: Record<DetectionType, AlertCatalogue> = {
  person: PERSON_ALERTS,
  vehicle: VEHICLE_ALERTS,
  baggage: BAGGAGE_ALERTS,
  object: OBJECT_ALERTS,
};

function pickAlert(type: DetectionType, flag: DetectionFlag): DetectionAlert | null {
  if (flag === "normal") return null;
  return pick(ALERTS_BY_TYPE[type][flag]);
}

// ── Per-camera behaviour ─────────────────────────────────────────────────────
// `types` is a weighted pool (by repetition). `flagBias` = [P(normal), P(watch)];
// remaining probability is P(alert).

interface CameraProfile {
  types: DetectionType[];
  flagBias: [number, number];
  /** How many distinct subjects this feed's video actually shows. The roster is
   *  capped at this — a single-person clip detects one person, a crowd many. */
  count: number;
}

// Types + count are tuned to match what each feed's video actually shows. These
// are all interior/exterior terminal scenes (people + luggage), so none emit
// `vehicle`. The vehicle branch of buildRoster() stays available for genuine
// vehicle-facing feeds (e.g. a drop-off or gate barrier) — just add "vehicle".
const CAMERA_PROFILE: Record<string, CameraProfile> = {
  "CAM-112": { types: ["person", "person", "person", "person", "baggage"],  flagBias: [0.82, 0.13], count: 10 },
  "CAM-105": { types: ["person"],                                            flagBias: [0.50, 0.30], count: 1  },
  "CAM-108": { types: ["person", "person", "baggage", "baggage", "baggage"], flagBias: [0.55, 0.25], count: 5  },
  "CAM-121": { types: ["person", "person", "person", "person", "baggage"],   flagBias: [0.50, 0.28], count: 9  },
  "CAM-201": { types: ["person"],                                            flagBias: [0.82, 0.15], count: 10 },
  "CAM-205": { types: ["person", "person", "person", "baggage"],             flagBias: [0.78, 0.16], count: 7  },
  "CAM-208": { types: ["baggage", "baggage", "baggage", "person", "object"], flagBias: [0.68, 0.22], count: 5  },
  "CAM-212": { types: ["object", "object", "baggage", "baggage"],            flagBias: [0.55, 0.25], count: 4  },
  "CAM-215": { types: ["person"],                                            flagBias: [0.83, 0.14], count: 11 },
  "CAM-301": { types: ["object"],                                            flagBias: [0.00, 0.20], count: 1  },
  "CAM-305": { types: ["person", "person", "person", "person", "baggage"],   flagBias: [0.88, 0.10], count: 4  },
  "CAM-308": { types: ["person", "person", "person", "person", "baggage"],   flagBias: [0.88, 0.10], count: 4  },
};

const DEFAULT_PROFILE: CameraProfile = {
  types: ["person", "person", "person", "baggage"],
  flagBias: [0.80, 0.15],
  count: 6,
};

// ── Helpers ──────────────────────────────────────────────────────────────────

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickFlag([pNormal, pWatch]: [number, number]): DetectionFlag {
  const r = Math.random();
  if (r < pNormal) return "normal";
  if (r < pNormal + pWatch) return "watch";
  return "alert";
}

function confidenceFor(flag: DetectionFlag): number {
  if (flag === "alert") return randInt(92, 99);
  if (flag === "watch") return randInt(86, 96);
  return randInt(80, 95);
}

// Pick an unused index from a pool so identities never repeat within a roster.
// Once the pool is exhausted, repeats are allowed (roster larger than pool).
function pickDistinctIndex(len: number, used: Set<number>): number {
  if (used.size >= len) return Math.floor(Math.random() * len);
  let idx: number;
  do {
    idx = Math.floor(Math.random() * len);
  } while (used.has(idx));
  used.add(idx);
  return idx;
}

// ── Roster generator ─────────────────────────────────────────────────────────

/**
 * Build the full set of subjects a camera's video actually shows — sized by the
 * camera's `count`, with distinct person/vehicle identities (no duplicates).
 * `timestamp` and `snapshot` are left blank here; the UI fills them in as it
 * progressively reveals each detection while the video plays.
 */
export function buildRoster(camId: string): Detection[] {
  const profile = CAMERA_PROFILE[camId] ?? DEFAULT_PROFILE;
  const usedPersons = new Set<number>();
  const usedVehicles = new Set<number>();
  const roster: Detection[] = [];

  for (let i = 0; i < profile.count; i++) {
    const type = pick(profile.types);
    const flag = pickFlag(profile.flagBias);
    const confidence = confidenceFor(flag);
    const alert = pickAlert(type, flag);
    const id = `DET-${String(i + 1).padStart(4, "0")}`;

    let title: string;
    let subtitle: string;
    let fields: DetectionField[];

    if (type === "person") {
      const p = PERSON_POOL[pickDistinctIndex(PERSON_POOL.length, usedPersons)];
      title = p.name;
      subtitle = `${p.idLabel} ${p.idValue}`;
      fields = [
        { label: "Gender", value: p.gender },
        { label: "Age", value: String(p.age) },
        { label: "Nationality", value: p.nationality },
        { label: p.idLabel, value: p.idValue },
        { label: "Direction", value: pick(DIRECTIONS) },
        { label: "Dwell Time", value: `${randInt(0, 5)}m ${randInt(0, 59)}s` },
        { label: "Watchlist", value: alert ? alert.label : "No Match" },
      ];
    } else if (type === "vehicle") {
      const v = VEHICLE_POOL[pickDistinctIndex(VEHICLE_POOL.length, usedVehicles)];
      title = v.plate;
      subtitle = `${v.colour} ${v.make}`;
      fields = [
        { label: "Plate No", value: v.plate },
        { label: "Make", value: v.make },
        { label: "Colour", value: v.colour },
        { label: "Type", value: v.type },
        { label: "Reg. Owner", value: v.owner },
        { label: "Speed", value: `${randInt(0, 25)} km/h` },
        { label: "Access", value: alert ? alert.label : "Permit Valid" },
      ];
    } else if (type === "baggage") {
      const b = pick(BAGGAGE_POOL);
      title = alert ? alert.label : b.label;
      subtitle = b.category;
      fields = [
        { label: "Category", value: b.category },
        { label: "Size", value: b.size },
        { label: "Owner Proximity", value: alert ? "None within 5 m" : "Attended" },
        {
          label: "Stationary For",
          value: alert ? `${randInt(6, 12)}m ${randInt(0, 59)}s` : `${randInt(0, 2)}m ${randInt(0, 59)}s`,
        },
      ];
    } else {
      const o = pick(OBJECT_POOL);
      title = alert ? alert.label : o.label;
      subtitle = o.detail;
      fields = [
        { label: "Category", value: o.detail },
        { label: "Status", value: alert ? "Requires Action" : "Monitoring" },
        { label: "Location", value: "Restricted floor" },
      ];
    }

    roster.push({ id, type, title, subtitle, confidence, flag, timestamp: "", snapshot: null, fields, alert });
  }

  return roster;
}
