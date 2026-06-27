"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ScanFace, BookOpen, Award, ClipboardCheck, Settings as SettingsIcon,
  Camera, CheckCircle2, Shield, Cpu, TrendingUp, Clock, Calendar,
  ChevronRight, Bell, Download,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, RadialBarChart, RadialBar, PolarAngleAxis,
} from "recharts";
import { useAppStore } from "@/lib/store";
import {
  studentMetrics, studentSubjects, studentAttendanceHistory,
  studentPerformanceTrend,
} from "@/lib/mock-data";
import { MetricCard, StatusBadge } from "@/components/shared";
import { PageHeader, DashCard, SectionTitle } from "../shared/DashParts";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  NotificationsPage as _NP, HomeworkPage, TimetablePage, NoticesPage,
  AIInsightsPage, SessionsCard,
} from "../shared/ExtraPages";
import { FaceIDAttendance } from "./FaceIDAttendance";

export function StudentDashboard() {
  const page = useAppStore((s) => s.dashboardPage) as
    | "overview" | "attendance" | "subjects" | "performance" | "timetable" | "homework" | "notices" | "ai-insights" | "faceid" | "settings";

  switch (page) {
    case "overview": return <Overview />;
    case "attendance": return <AttendancePage />;
    case "subjects": return <SubjectsPage />;
    case "performance": return <PerformancePage />;
    case "timetable": return <TimetablePage />;
    case "homework": return <HomeworkPage viewer="student" />;
    case "notices": return <NoticesPage />;
    case "ai-insights": return <AIInsightsPage />;
    case "faceid": return <FaceIDAttendance />;
    case "settings": return <SettingsPage />;
    default: return <Overview />;
  }
}

function Overview() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Hi Aarav 👋"
        subtitle="Your attendance and performance snapshot for this term."
        action={<Button size="sm"><Download className="h-4 w-4" />Download report</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {studentMetrics.map((m, i) => <MetricCard key={m.label} metric={m} index={i} />)}
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Performance trend */}
        <DashCard className="lg:col-span-7 p-6">
          <SectionTitle title="Your progress this term" />
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={studentPerformanceTrend}>
              <defs>
                <linearGradient id="scoreG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.55 0.22 277)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="oklch(0.55 0.22 277)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="attG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.60 0.24 296)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="oklch(0.60 0.24 296)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.005 230)" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
              <YAxis domain={[60, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
              <Tooltip contentStyle={{ background: "oklch(1 0 0)", border: "1px solid oklch(0.92 0.005 230)", borderRadius: 12, fontSize: 12 }} />
              <Area type="monotone" dataKey="score" stroke="oklch(0.55 0.22 277)" strokeWidth={2} fill="url(#scoreG)" name="Performance %" />
              <Area type="monotone" dataKey="attendance" stroke="oklch(0.60 0.24 296)" strokeWidth={2} fill="url(#attG)" name="Attendance %" />
            </AreaChart>
          </ResponsiveContainer>
        </DashCard>

        {/* Today's snapshot */}
        <DashCard className="lg:col-span-5 p-6">
          <SectionTitle title="Today's classes" />
          <ul className="space-y-2">
            {studentSubjects.slice(0, 4).map((s, i) => (
              <motion.li
                key={s.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold text-white" style={{ background: s.color }}>
                  {s.name[0]}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium">{s.name}</div>
                  <div className="text-[11px] text-muted-foreground">{s.nextClass}</div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </motion.li>
            ))}
          </ul>
        </DashCard>
      </div>

      {/* Recent attendance */}
      <DashCard className="overflow-hidden">
        <div className="border-b border-border p-5">
          <SectionTitle title="Recent attendance" action={<button className="text-xs text-primary hover:underline">View all</button>} />
        </div>
        <ul className="divide-y divide-border">
          {studentAttendanceHistory.slice(0, 6).map((h, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className="flex items-center gap-4 px-5 py-3"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-[10px] font-semibold uppercase text-muted-foreground">
                {h.date.split(" ")[1]}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium">{h.subject}</div>
                <div className="text-[11px] text-muted-foreground">{h.date} • {h.time}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium uppercase text-muted-foreground">
                  {h.method}
                </span>
                <StatusBadge status={h.status as "present" | "absent" | "late"} />
              </div>
            </motion.li>
          ))}
        </ul>
      </DashCard>
    </div>
  );
}

function AttendancePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="My attendance" subtitle="Subject-wise attendance with history and trends." action={<Button size="sm"><Download className="h-4 w-4" />Export</Button>} />

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Overall attendance", value: "92.4%", color: "emerald" },
          { label: "Classes attended", value: "184 / 199", color: "primary" },
          { label: "Late arrivals", value: "8", color: "amber" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft"
          >
            <div className="text-xs text-muted-foreground">{s.label}</div>
            <div className={cn(
              "mt-1 text-2xl font-semibold tabular-nums",
              s.color === "emerald" && "text-emerald-600",
              s.color === "amber" && "text-amber-600",
            )}>{s.value}</div>
          </motion.div>
        ))}
      </div>

      <DashCard className="overflow-hidden">
        <div className="border-b border-border p-5">
          <SectionTitle title="Attendance history" />
        </div>
        <ul className="divide-y divide-border">
          {studentAttendanceHistory.map((h, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className="flex items-center gap-4 px-5 py-3 hover:bg-muted/30"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-[10px] font-semibold uppercase text-muted-foreground">
                {h.date.split(" ")[1]}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium">{h.subject}</div>
                <div className="text-[11px] text-muted-foreground">{h.date} • {h.time}</div>
              </div>
              <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium uppercase text-muted-foreground">
                {h.method}
              </span>
              <StatusBadge status={h.status as "present" | "absent" | "late"} />
            </motion.li>
          ))}
        </ul>
      </DashCard>
    </div>
  );
}

function SubjectsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="My subjects" subtitle={`${studentSubjects.length} subjects enrolled this term`} />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {studentSubjects.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-lift"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold text-white" style={{ background: s.color }}>
                  {s.name[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold">{s.name}</div>
                  <div className="text-xs text-muted-foreground">{s.teacher}</div>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-3 text-center">
              <div>
                <div className="text-sm font-semibold tabular-nums">{s.attendance}%</div>
                <div className="text-[10px] text-muted-foreground">Attendance</div>
              </div>
              <div>
                <div className="text-sm font-semibold tabular-nums">{s.performance}%</div>
                <div className="text-[10px] text-muted-foreground">Performance</div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Next class</span>
              <span className="font-medium">{s.nextClass}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function PerformancePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Performance" subtitle="Subject-wise scores and term-wise trends." />

      <div className="grid gap-4 lg:grid-cols-12">
        <DashCard className="lg:col-span-5 p-6">
          <SectionTitle title="Overall score" />
          <ResponsiveContainer width="100%" height={200}>
            <RadialBarChart innerRadius="65%" outerRadius="100%" data={[{ value: 87.5, fill: "oklch(0.55 0.22 277)" }]} startAngle={90} endAngle={-270}>
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
              <RadialBar background dataKey="value" cornerRadius={20} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="-mt-[120px] mb-[60px] text-center">
            <div className="text-3xl font-semibold tabular-nums">87.5%</div>
            <div className="text-xs text-muted-foreground">Avg performance</div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="rounded-lg border border-border bg-background/40 p-2">
              <div className="text-sm font-semibold text-emerald-600">+3.4pp</div>
              <div className="text-[10px] text-muted-foreground">vs last term</div>
            </div>
            <div className="rounded-lg border border-border bg-background/40 p-2">
              <div className="text-sm font-semibold">Rank 4</div>
              <div className="text-[10px] text-muted-foreground">in class 12-A</div>
            </div>
          </div>
        </DashCard>

        <DashCard className="lg:col-span-7 p-6">
          <SectionTitle title="Score & attendance trend" />
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={studentPerformanceTrend}>
              <defs>
                <linearGradient id="sG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.55 0.22 277)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="oklch(0.55 0.22 277)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.005 230)" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
              <YAxis domain={[60, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
              <Tooltip contentStyle={{ background: "oklch(1 0 0)", border: "1px solid oklch(0.92 0.005 230)", borderRadius: 12, fontSize: 12 }} />
              <Area type="monotone" dataKey="score" stroke="oklch(0.55 0.22 277)" strokeWidth={2} fill="url(#sG)" name="Score" />
              <Area type="monotone" dataKey="attendance" stroke="oklch(0.60 0.24 296)" strokeWidth={2} fill="transparent" name="Attendance" />
            </AreaChart>
          </ResponsiveContainer>
        </DashCard>
      </div>

      <DashCard className="p-6">
        <SectionTitle title="Subject-wise performance" />
        <div className="space-y-3">
          {studentSubjects.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-center gap-3"
            >
              <div className="w-32 shrink-0 text-sm font-medium">{s.name}</div>
              <div className="flex-1">
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${s.performance}%` }}
                    transition={{ delay: i * 0.05 + 0.2, duration: 0.6 }}
                    className="h-full rounded-full"
                    style={{ background: s.color }}
                  />
                </div>
              </div>
              <div className="w-12 text-right text-sm font-semibold tabular-nums">{s.performance}%</div>
            </motion.div>
          ))}
        </div>
      </DashCard>
    </div>
  );
}

function FaceIDPage() {
  const [step, setStep] = useState<"intro" | "scanning" | "done">("intro");
  const [progress, setProgress] = useState(0);
  const enrollIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Clear interval on unmount — prevents state updates on unmounted component
  useEffect(() => {
    return () => {
      if (enrollIntervalRef.current) {
        clearInterval(enrollIntervalRef.current);
        enrollIntervalRef.current = null;
      }
    };
  }, []);

  const startEnrollment = () => {
    setStep("scanning");
    setProgress(0);
    // Clear any previous interval before starting a new one
    if (enrollIntervalRef.current) clearInterval(enrollIntervalRef.current);
    const tick = () => {
      setProgress((p) => {
        if (p >= 100) {
          if (enrollIntervalRef.current) {
            clearInterval(enrollIntervalRef.current);
            enrollIntervalRef.current = null;
          }
          setStep("done");
          toast.success("Face ID enrolled successfully!");
          return 100;
        }
        return p + 4;
      });
    };
    enrollIntervalRef.current = setInterval(tick, 60);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Face ID" subtitle="Enroll your face for AI attendance. Data is encrypted and on-device." />

      <div className="grid gap-4 lg:grid-cols-12">
        <DashCard className="lg:col-span-7 p-6">
          <SectionTitle title="Enrollment status" action={
            <StatusBadge status={step === "done" ? "active" : "invited"} />
          } />

          <div className="relative mx-auto mt-6 aspect-square w-full max-w-sm rounded-2xl bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }} />

            <AnimatePresence mode="wait">
              {step === "intro" && (
                <motion.div
                  key="intro"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center text-center"
                >
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/20 backdrop-blur"
                  >
                    <ScanFace className="h-10 w-10 text-primary" />
                  </motion.div>
                  <p className="mt-4 text-sm font-medium text-white/80">Ready to enroll</p>
                  <p className="mt-1 text-xs text-white/50">Click below to start face capture</p>
                </motion.div>
              )}

              {step === "scanning" && (
                <motion.div
                  key="scanning"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0"
                >
                  {/* Face oval guide */}
                  <div className="absolute left-1/2 top-1/2 h-48 w-40 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-2 border-primary/60 shadow-[0_0_40px_rgba(16,185,129,0.3)]" />

                  {/* Scanline */}
                  <motion.div
                    initial={{ top: "20%" }}
                    animate={{ top: "80%" }}
                    transition={{ duration: 1.2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                    className="absolute inset-x-12 h-0.5 bg-primary shadow-[0_0_10px_2px_var(--primary)]"
                  />

                  {/* Progress */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex justify-between text-[11px] text-white/60">
                      <span>Capturing face data...</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === "done" && (
                <motion.div
                  key="done"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-emerald-500/10 backdrop-blur"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 380, damping: 20 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-white shadow-glow"
                  >
                    <CheckCircle2 className="h-10 w-10" />
                  </motion.div>
                  <p className="mt-4 text-sm font-medium text-white">Enrollment complete</p>
                  <p className="mt-1 text-xs text-white/60">Your face ID is ready for AI attendance</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-6 flex justify-center gap-2">
            {step === "intro" && <Button onClick={startEnrollment}><Camera className="h-4 w-4" />Start enrollment</Button>}
            {step === "done" && (
              <>
                <Button variant="outline" onClick={() => { setStep("intro"); setProgress(0); }}>Re-enroll</Button>
                <Button variant="outline" onClick={() => toast.info("Face ID data deletion scheduled")}>Delete my data</Button>
              </>
            )}
          </div>
        </DashCard>

        <DashCard className="lg:col-span-5 p-6">
          <SectionTitle title="Privacy & security" />
          <ul className="space-y-3">
            {[
              { icon: <Cpu className="h-4 w-4" />, t: "On-device processing", d: "Face matching happens on your device, not in the cloud." },
              { icon: <Shield className="h-4 w-4" />, t: "Encrypted embeddings", d: "We store face embeddings (not images), AES-256 encrypted." },
              { icon: <CheckCircle2 className="h-4 w-4" />, t: "Row-level security", d: "Only you and your institute admin can read your data." },
              { icon: <Bell className="h-4 w-4" />, t: "Delete anytime", d: "Request complete data deletion in one click." },
            ].map((p, i) => (
              <motion.li
                key={p.t}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 rounded-xl border border-border bg-background/40 p-3"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {p.icon}
                </div>
                <div>
                  <div className="text-sm font-medium">{p.t}</div>
                  <div className="text-xs text-muted-foreground">{p.d}</div>
                </div>
              </motion.li>
            ))}
          </ul>
        </DashCard>
      </div>
    </div>
  );
}

function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" subtitle="Manage your student account and preferences." />
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { t: "Profile", d: "Name, email, photo, roll no.", icon: <BookOpen className="h-4 w-4" /> },
          { t: "Notifications", d: "Absence alerts, class reminders.", icon: <Bell className="h-4 w-4" /> },
          { t: "Privacy", d: "Face ID data, attendance visibility.", icon: <Shield className="h-4 w-4" /> },
          { t: "Account", d: "Password, 2FA, sessions.", icon: <SettingsIcon className="h-4 w-4" /> },
        ].map((s, i) => (
          <motion.div
            key={s.t}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">{s.icon}</div>
            <div className="flex-1">
              <div className="text-sm font-semibold">{s.t}</div>
              <div className="text-xs text-muted-foreground">{s.d}</div>
            </div>
            <button className="text-xs font-medium text-primary hover:underline">Edit</button>
          </motion.div>
        ))}
      </div>
      <SessionsCard />
    </div>
  );
}
