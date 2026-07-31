"use client";

import { useMemo, useState } from "react";
import {
  Users,
  UserPlus,
  ClipboardList,
  Clock,
  MapPin,
  Smartphone,
  X,
  CheckCircle2,
  Plus,
  Layers,
} from "lucide-react";
import {
  WORKERS,
  SEED_ASSIGNMENTS,
  type Worker,
  type WorkAssignment,
  type Priority,
} from "@/lib/workforce";
import { useServices, useHydrateServices } from "@/lib/services";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const priorityCfg: Record<Priority, { label: string; chip: string; dot: string }> = {
  high: { label: "HIGH", chip: "border-tactical-red/40 bg-tactical-red/10 text-tactical-red", dot: "bg-tactical-red" },
  medium: { label: "MEDIUM", chip: "border-tactical-amber/40 bg-tactical-amber/10 text-tactical-amber", dot: "bg-tactical-amber" },
  low: { label: "LOW", chip: "border-tactical-green/40 bg-tactical-green/10 text-tactical-green", dot: "bg-tactical-green" },
};

function statusOf(worker: Worker, assignments: WorkAssignment[]) {
  if (assignments.some((a) => a.workerId === worker.id))
    return { label: "ON TASK", chip: "border-tactical-cyan/40 bg-tactical-cyan/10 text-tactical-cyan" };
  return worker.base === "on_break"
    ? { label: "ON BREAK", chip: "border-tactical-amber/40 bg-tactical-amber/10 text-tactical-amber" }
    : { label: "ON DUTY", chip: "border-tactical-green/40 bg-tactical-green/10 text-tactical-green" };
}

export default function WorkforcePage() {
  useHydrateServices();
  const services = useServices();
  const [assignments, setAssignments] = useState<WorkAssignment[]>(SEED_ASSIGNMENTS);

  // `assignFor` = a specific worker (from a card) | "new" (choose worker) | null
  const [assignFor, setAssignFor] = useState<Worker | "new" | null>(null);
  const [formWorkerId, setFormWorkerId] = useState<string>(WORKERS[0].id);
  const [serviceId, setServiceId] = useState<string>("");
  const [dueTime, setDueTime] = useState("09:30");
  const [priority, setPriority] = useState<Priority>("high");

  const byWorker = useMemo(() => {
    const m: Record<string, WorkAssignment[]> = {};
    for (const a of assignments) (m[a.workerId] ??= []).push(a);
    return m;
  }, [assignments]);

  const resetForm = () => {
    setServiceId(services[0]?.id ?? "");
    setDueTime("09:30");
    setPriority("high");
  };
  const openAssign = (w: Worker) => { setAssignFor(w); setFormWorkerId(w.id); resetForm(); };
  const openNewJob = () => { setAssignFor("new"); setFormWorkerId(WORKERS[0].id); resetForm(); };

  const confirmAssign = () => {
    const svc = services.find((s) => s.id === serviceId);
    if (!svc) return;
    const now = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    setAssignments((prev) => [
      { id: `wa-${Date.now()}`, workerId: formWorkerId, serviceId: svc.id, serviceName: svc.name, steps: svc.steps.length, dueTime, priority, assignedAt: now },
      ...prev,
    ]);
    setAssignFor(null);
  };

  const unassign = (id: string) => setAssignments((prev) => prev.filter((a) => a.id !== id));

  const targetName = assignFor === "new" ? WORKERS.find((w) => w.id === formWorkerId)?.name : assignFor?.name;
  const targetId = assignFor === "new" ? formWorkerId : assignFor?.id;

  return (
    <div className="flex h-[calc(100vh-5rem)] -m-4 flex-col bg-background">
      {/* header */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-border/50 bg-card/40 px-4 md:px-6 backdrop-blur">
        <div className="flex items-center gap-3">
          <Users className="h-5 w-5 text-tactical-cyan" />
          <div>
            <h1 className="text-lg font-bold tracking-tight md:text-xl">Task Assignment</h1>
            <p className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">Field Workforce</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-md border border-tactical-cyan/30 bg-tactical-cyan/10 px-3 py-1.5 font-mono text-[10px] font-bold tracking-wider text-tactical-cyan sm:flex">
            <ClipboardList className="h-3.5 w-3.5" />
            {assignments.length} ACTIVE
          </span>
          <Button size="sm" className="font-mono text-[11px] tracking-wider" onClick={openNewJob}>
            <Plus className="h-3.5 w-3.5" />
            New Job
          </Button>
        </div>
      </div>

      <div className="flex flex-1 flex-col lg:flex-row min-h-0">
        {/* workers grid */}
        <div className="flex-1 min-w-0 overflow-y-auto p-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {WORKERS.map((w) => {
              const st = statusOf(w, assignments);
              const jobs = byWorker[w.id] ?? [];
              return (
                <div key={w.id} className="rounded-xl border border-border/60 bg-card p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-tactical-cyan/30 bg-tactical-cyan/10 font-mono text-sm font-bold text-tactical-cyan">
                        {w.avatar}
                      </div>
                      <div>
                        <p className="font-bold text-foreground text-sm">{w.name}</p>
                        <p className="font-mono text-[10px] text-muted-foreground">{w.role}</p>
                      </div>
                    </div>
                    <span className={`rounded border px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider ${st.chip}`}>{st.label}</span>
                  </div>

                  <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-muted-foreground">
                    <span className="flex items-center gap-1.5"><MapPin className="h-3 w-3" />{w.zone}</span>
                    <span className="flex items-center gap-1.5"><Smartphone className="h-3 w-3" />ID {w.id}</span>
                  </div>

                  {jobs.length > 0 && (
                    <div className="mt-3 space-y-1.5">
                      {jobs.map((a) => (
                        <div key={a.id} className="flex items-center justify-between rounded-lg border border-border/50 bg-secondary/30 px-2.5 py-1.5">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className={`h-1.5 w-1.5 rounded-full ${priorityCfg[a.priority].dot}`} />
                            <span className="font-mono text-[11px] font-semibold text-foreground truncate">{a.serviceName}</span>
                            <span className="font-mono text-[9px] text-muted-foreground shrink-0">· {a.steps} steps</span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-mono text-[9px] text-muted-foreground">Due {a.dueTime}</span>
                            <button onClick={() => unassign(a.id)} className="text-muted-foreground hover:text-tactical-red">
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3 w-full font-mono text-[11px] tracking-wider text-tactical-cyan border-tactical-cyan/40"
                    onClick={() => openAssign(w)}
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                    Assign Task
                  </Button>
                </div>
              );
            })}
          </div>
        </div>

        {/* active assignments panel */}
        <div className="w-full lg:w-80 shrink-0 border-t lg:border-t-0 lg:border-l border-border/50 bg-card/40 flex flex-col min-h-0">
          <div className="shrink-0 border-b border-border/40 px-4 py-3">
            <p className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase font-bold">Active Assignments</p>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {assignments.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-muted-foreground/40">
                <ClipboardList className="h-8 w-8 mb-2" />
                <span className="font-mono text-[10px] tracking-widest">NO ASSIGNMENTS</span>
              </div>
            ) : (
              assignments.map((a) => {
                const w = WORKERS.find((x) => x.id === a.workerId);
                return (
                  <div key={a.id} className="rounded-lg border border-border/50 bg-secondary/30 p-3">
                    <div className="flex items-center justify-between">
                      <span className={`rounded border px-1.5 py-0.5 font-mono text-[8px] font-bold tracking-wider ${priorityCfg[a.priority].chip}`}>{priorityCfg[a.priority].label}</span>
                      <button onClick={() => unassign(a.id)} className="text-muted-foreground hover:text-tactical-red"><X className="h-3 w-3" /></button>
                    </div>
                    <p className="mt-1.5 font-mono text-[12px] font-bold text-foreground">{a.serviceName}</p>
                    <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-muted-foreground">
                      <span>{w?.name ?? a.workerId}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />Due {a.dueTime}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* assign / new-job dialog */}
      <Dialog open={!!assignFor} onOpenChange={(o) => !o && setAssignFor(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{assignFor === "new" ? "Create Job" : "Assign Task"}</DialogTitle>
            <DialogDescription>Link a service and assign it to a worker.</DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            {assignFor === "new" && (
              <div className="space-y-1.5">
                <label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Worker</label>
                <Select value={formWorkerId} onValueChange={setFormWorkerId}>
                  <SelectTrigger className="font-mono text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {WORKERS.map((w) => (
                      <SelectItem key={w.id} value={w.id}>{w.name} · {w.id}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <Layers className="h-3 w-3" /> Service
              </label>
              <Select value={serviceId} onValueChange={setServiceId}>
                <SelectTrigger className="font-mono text-xs"><SelectValue placeholder="Select a service" /></SelectTrigger>
                <SelectContent>
                  {services.map((s) => (
                    <SelectItem key={s.id} value={s.id}>{s.name} ({s.steps.length} steps)</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="font-mono text-[9px] text-muted-foreground">Services come from Service Creation.</p>
            </div>

            <div className="flex gap-3">
              <div className="flex-1 space-y-1.5">
                <label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Due time</label>
                <input
                  type="time"
                  value={dueTime}
                  onChange={(e) => setDueTime(e.target.value)}
                  className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm font-mono outline-none focus-visible:border-ring"
                />
              </div>
              <div className="flex-1 space-y-1.5">
                <label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Priority</label>
                <Select value={priority} onValueChange={(v) => setPriority(v as Priority)}>
                  <SelectTrigger className="font-mono text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="rounded-lg border border-tactical-cyan/20 bg-tactical-cyan/5 p-2.5 flex items-start gap-2">
              <Smartphone className="h-3.5 w-3.5 text-tactical-cyan mt-0.5 shrink-0" />
              <p className="font-mono text-[10px] text-muted-foreground leading-relaxed">
                {targetName ? `${targetName} sees this in the mobile app after signing in with Worker ID ${targetId}.` : ""}
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <Button variant="ghost" onClick={() => setAssignFor(null)}>Cancel</Button>
            <Button onClick={confirmAssign} disabled={!serviceId}>
              <CheckCircle2 className="h-4 w-4" />
              {assignFor === "new" ? "Create Job" : "Assign"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
