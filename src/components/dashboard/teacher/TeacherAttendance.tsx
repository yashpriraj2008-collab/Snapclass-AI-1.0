"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera, Clock, Users, CheckCircle2, X, ChevronLeft,
  ScanFace, Loader2, AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader, DashCard } from "../shared/DashParts";
import { StatusBadge, InitialsAvatar } from "@/components/shared";
import { teacherTodayClasses, attendanceRoster } from "@/lib/mock-data";
import { useAppStore } from "@/lib/store";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type MarkMode = "roster" | "ai" | null;

export function TeacherAttendance() {
  const [activeClass, setActiveClass] = useState<typeof teacherTodayClasses[0] | null>(null);
  const [markMode, setMarkMode] = useState<MarkMode>(null);
  const [roster, setRoster] = useState(
    attendanceRoster.map((r) => ({ ...r }))
  );
  const [aiScanning, setAiScanning] = useState(false);
  const [aiProgress, setAiProgress] = useState(0);

  const toggleStatus = (id: string) => {
    setRoster((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status: r.status === "present" ? "absent" : r.status === "absent" ? "late" : "present",
            }
          : r
      )
    );
  };

  const present = roster.filter((r) => r.status === "present").length;
  const late = roster.filter((r) => r.status === "late").length;
  const absent = roster.filter((r) => r.status === "absent").length;

  const handleStartAI = () => {
    setMarkMode("ai");
    setAiScanning(true);
    setAiProgress(0);
    const total = roster.filter((r) => r.status !== "absent").length;
    let idx = 0;
    const tick = () => {
      if (idx >= total) {
        setAiScanning(false);
        toast.success(`AI attendance complete: ${total} students recognized`);
        return;
      }
      idx++;
      setAiProgress(Math.round((idx / total) * 100));
      setTimeout(tick, 80);
    };
    setTimeout(tick, 500);
  };

  const handleSaveAttendance = () => {
    toast.success(`Attendance saved: ${present} present, ${late} late, ${absent} absent`);
    setActiveClass(null);
    setMarkMode(null);
  };

  // ── Attendance marking modal ──
  if (activeClass && markMode === "roster") {
    return (
      <AttendanceRosterModal
        classInfo={activeClass}
        roster={roster}
        toggleStatus={toggleStatus}
        present={present}
        late={late}
        absent={absent}
        onClose={() => { setActiveClass(null); setMarkMode(null); }}
        onSave={handleSaveAttendance}
      />
    );
  }

  // ── AI attendance modal ──
  if (activeClass && markMode === "ai") {
    return (
      <AIAttendanceModal
        classInfo={activeClass}
        scanning={aiScanning}
        progress={aiProgress}
        roster={roster}
        onClose={() => { setActiveClass(null); setMarkMode(null); setAiScanning(false); }}
        onSave={handleSaveAttendance}
      />
    );
  }

  // ── Today's classes list ──
  return (
    <div className="space-y-6">
      <PageHeader
        title="Today's classes"
        subtitle="Mark attendance for each class with one tap or AI camera."
        action={
          <Button
            variant="gradient"
            size="sm"
            onClick={() => {
              const firstClass = teacherTodayClasses.find((c) => c.status !== "completed");
              if (firstClass) {
                setActiveClass(firstClass);
                handleStartAI();
              } else {
                toast.info("All classes completed today!");
              }
            }}
          >
            <Camera className="h-4 w-4" /> Start AI attendance
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        {teacherTodayClasses.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-lift"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm font-semibold">{c.subject}</div>
                <div className="text-xs text-muted-foreground">Class {c.className} • {c.room}</div>
              </div>
              <StatusBadge status={c.status as "completed" | "in_progress" | "upcoming"} />
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />{c.time}
              <span>•</span>
              <Users className="h-3 w-3" />{c.students} students
            </div>
            {c.status === "completed" && (
              <div className="mt-3 rounded-lg bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="mr-1 inline h-3 w-3" />
                All {c.attendanceMarked} students marked
              </div>
            )}
            {c.status === "in_progress" && (
              <div className="mt-3">
                <div className="flex justify-between text-[11px] text-muted-foreground">
                  <span>{c.attendanceMarked}/{c.students} marked</span>
                  <span>{Math.round((c.attendanceMarked / c.students) * 100)}%</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(c.attendanceMarked / c.students) * 100}%` }}
                    transition={{ delay: i * 0.05 + 0.3, duration: 0.6 }}
                    className="h-full rounded-full bg-amber-500"
                  />
                </div>
                <div className="mt-3 flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={() => { setActiveClass(c); setMarkMode("roster"); }}
                  >
                    Continue marking
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => { setActiveClass(c); handleStartAI(); }}
                  >
                    <ScanFace className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            )}
            {c.status === "upcoming" && (
              <div className="mt-3 flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => { setActiveClass(c); setMarkMode("roster"); }}
                >
                  Mark attendance
                </Button>
                <Button
                  variant="gradient"
                  size="sm"
                  onClick={() => { setActiveClass(c); handleStartAI(); }}
                >
                  <ScanFace className="h-3.5 w-3.5" /> AI
                </Button>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// ATTENDANCE ROSTER MODAL — tap to mark present/late/absent
// ═════════════════════════════════════════════════════════════
function AttendanceRosterModal({
  classInfo,
  roster,
  toggleStatus,
  present,
  late,
  absent,
  onClose,
  onSave,
}: {
  classInfo: typeof teacherTodayClasses[0];
  roster: typeof attendanceRoster;
  toggleStatus: (id: string) => void;
  present: number;
  late: number;
  absent: number;
  onClose: () => void;
  onSave: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="text-xl font-semibold">{classInfo.subject}</h1>
            <p className="text-xs text-muted-foreground">Class {classInfo.className} • {classInfo.time}</p>
          </div>
        </div>
        <Button variant="gradient" size="sm" onClick={onSave}>
          <CheckCircle2 className="h-4 w-4" /> Save
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Present", value: present, color: "text-emerald-600" },
          { label: "Late", value: late, color: "text-amber-600" },
          { label: "Absent", value: absent, color: "text-rose-600" },
          { label: "Total", value: roster.length, color: "" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-3 text-center shadow-soft">
            <div className={cn("text-xl font-semibold tabular-nums", s.color)}>{s.value}</div>
            <div className="text-[10px] text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Roster */}
      <DashCard className="overflow-hidden">
        <div className="border-b border-border p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">Student roster</h2>
            <div className="flex gap-1.5 text-[11px]">
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" />Present</span>
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-500" />Late</span>
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-rose-500" />Absent</span>
            </div>
          </div>
        </div>
        <ul className="max-h-[500px] divide-y divide-border overflow-y-auto scrollbar-thin">
          {roster.map((r, i) => (
            <motion.li
              key={r.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.02 }}
              className="flex items-center gap-4 px-4 py-3 hover:bg-muted/30"
            >
              <span className="w-10 font-mono text-xs text-muted-foreground">{r.rollNo}</span>
              <InitialsAvatar name={r.name} color="oklch(0.55 0.22 277)" size="sm" />
              <div className="flex-1">
                <div className="text-sm font-medium">{r.name}</div>
              </div>
              <div className="flex gap-1">
                {(["present", "late", "absent"] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => toggleStatus(r.id)}
                    className={cn(
                      "rounded-md px-2.5 py-1 text-[11px] font-medium capitalize transition-all",
                      r.status === st
                        ? st === "present"
                          ? "bg-emerald-500 text-white"
                          : st === "late"
                          ? "bg-amber-500 text-white"
                          : "bg-rose-500 text-white"
                        : "bg-muted text-muted-foreground hover:bg-foreground/10"
                    )}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </motion.li>
          ))}
        </ul>
        <div className="flex items-center justify-between border-t border-border bg-muted/30 p-4">
          <span className="text-xs text-muted-foreground">Tap a status button to cycle</span>
          <Button variant="gradient" size="sm" onClick={onSave}>
            <CheckCircle2 className="h-4 w-4" /> Save attendance
          </Button>
        </div>
      </DashCard>
    </motion.div>
  );
}

// ═════════════════════════════════════════════════════════════
// AI ATTENDANCE MODAL — camera + face recognition simulation
// ═════════════════════════════════════════════════════════════
function AIAttendanceModal({
  classInfo,
  scanning,
  progress,
  roster,
  onClose,
  onSave,
}: {
  classInfo: typeof teacherTodayClasses[0];
  scanning: boolean;
  progress: number;
  roster: typeof attendanceRoster;
  onClose: () => void;
  onSave: () => void;
}) {
  const recognized = roster.filter((r) => r.status !== "absent");
  const liveCount = Math.round((progress / 100) * recognized.length);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="text-xl font-semibold">AI Attendance — {classInfo.subject}</h1>
            <p className="text-xs text-muted-foreground">Class {classInfo.className} • {classInfo.time}</p>
          </div>
        </div>
        {!scanning && (
          <Button variant="gradient" size="sm" onClick={onSave}>
            <CheckCircle2 className="h-4 w-4" /> Save
          </Button>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Camera viewport */}
        <DashCard className="lg:col-span-7 overflow-hidden">
          <div className="relative aspect-video bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }} />

            {/* Face boxes */}
            <AnimatePresence>
              {scanning && [0, 1, 2, 3, 4].map((idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ delay: idx * 0.15 }}
                  className="absolute h-24 w-20 -translate-x-1/2 -translate-y-1/2 rounded-lg border-2 border-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.4)]"
                  style={{ left: `${15 + idx * 18}%`, top: `${30 + (idx % 3) * 20}%` }}
                >
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-indigo-500 px-2 py-0.5 text-[10px] font-semibold text-white">
                    Student {idx + 1} • 9{5 + idx}.%
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {!scanning && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 380, damping: 20 }}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-white shadow-glow"
                >
                  <CheckCircle2 className="h-10 w-10" />
                </motion.div>
                <p className="mt-4 text-sm font-medium text-white">Scan complete</p>
                <p className="mt-1 text-xs text-white/50">{recognized.length} students recognized</p>
              </div>
            )}

            {scanning && (
              <motion.div
                initial={{ top: 0 }}
                animate={{ top: "100%" }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_10px_2px_var(--primary)]"
              />
            )}

            {scanning && (
              <div className="absolute left-4 top-4 rounded-lg border border-white/10 bg-black/40 px-3 py-1.5 backdrop-blur">
                <div className="text-[10px] uppercase tracking-wider text-white/60">Recognized</div>
                <div className="text-lg font-semibold text-white">{liveCount}/{recognized.length}</div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-border p-4">
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><ScanFace className="h-3 w-3 text-primary" />On-device</span>
            </div>
            {scanning ? (
              <Button size="sm" variant="outline" onClick={onClose}>
                <Loader2 className="h-3.5 w-3.5 animate-spin" /> Scanning {progress}%
              </Button>
            ) : (
              <Button size="sm" variant="outline" onClick={onClose}>
                Close
              </Button>
            )}
          </div>
        </DashCard>

        {/* Live recognized list */}
        <DashCard className="lg:col-span-5 p-4">
          <h2 className="mb-2 text-sm font-semibold">Live recognized</h2>
          <div className="max-h-[400px] overflow-y-auto scrollbar-thin">
            <ul className="space-y-1.5">
              {recognized.slice(0, Math.max(1, liveCount)).map((r, i) => (
                <motion.li
                  key={r.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-2.5 rounded-lg border border-border bg-background/40 px-3 py-2"
                >
                  <InitialsAvatar name={r.name} color="oklch(0.55 0.22 277)" size="sm" />
                  <div className="flex-1 min-w-0">
                    <div className="truncate text-sm font-medium">{r.name}</div>
                    <div className="text-[11px] text-muted-foreground">Confidence {r.confidence}%</div>
                  </div>
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                </motion.li>
              ))}
            </ul>
          </div>
        </DashCard>
      </div>
    </motion.div>
  );
}
