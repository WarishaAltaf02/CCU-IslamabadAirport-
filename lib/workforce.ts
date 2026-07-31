// Static field-workforce catalogue for the Task Assignment demo. Worker IDs here
// MUST match the mobile app (ccu-field-worker-mobile) so a job assigned to a
// worker on this dashboard shows up when that worker logs into the phone app.

export interface Worker {
  id: string; // e.g. "1042" — same id the worker signs into the mobile app with
  name: string;
  role: string;
  zone: string;
  base: "on_duty" | "on_break";
  avatar: string; // initials
}

export const WORKERS: Worker[] = [
  { id: "1042", name: "Imran Haider",     role: "Ground Operations", zone: "Airside · Runway",   base: "on_duty",  avatar: "IH" },
  { id: "2087", name: "Bilal Ahmed",      role: "Runway Inspector",  zone: "Airside · Apron",    base: "on_duty",  avatar: "BA" },
  { id: "3310", name: "Sana Malik",       role: "Perimeter Officer", zone: "Landside · North",   base: "on_duty",  avatar: "SM" },
  { id: "4471", name: "Usman Tariq",      role: "Apron Marshal",     zone: "Airside · Stands",   base: "on_break", avatar: "UT" },
  { id: "5567", name: "Ayesha Siddiqui",  role: "Terminal Ops",      zone: "Terminal · Arrivals", base: "on_duty", avatar: "AS" },
];

export type Priority = "high" | "medium" | "low";

// A job = a service (workflow) assigned to a worker, with due time + priority.
export interface WorkAssignment {
  id: string;
  workerId: string;
  serviceId: string;
  serviceName: string;
  steps: number;
  dueTime: string;
  priority: Priority;
  assignedAt: string; // HH:MM
}

// Pre-seeded so the board isn't empty and lines up with the mobile app's seed
// (worker 1042 already has a Runway Inspection to show on the phone).
export const SEED_ASSIGNMENTS: WorkAssignment[] = [
  { id: "wa-1", workerId: "1042", serviceId: "runway-inspection", serviceName: "Runway Inspection", steps: 7, dueTime: "09:30", priority: "high", assignedAt: "08:10" },
  { id: "wa-2", workerId: "3310", serviceId: "perimeter-check", serviceName: "Perimeter Fence Check", steps: 4, dueTime: "13:15", priority: "low", assignedAt: "08:22" },
];

export function getWorker(id: string): Worker | undefined {
  return WORKERS.find((w) => w.id === id);
}
