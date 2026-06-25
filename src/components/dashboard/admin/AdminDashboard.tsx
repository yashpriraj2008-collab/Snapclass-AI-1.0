"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, BookOpen, GraduationCap, ClipboardCheck, BarChart3, FileText,
  Plus, Download, Search, Filter, Camera, ScanFace, CheckCircle2, X,
  Clock, MoreHorizontal, TrendingUp, AlertTriangle, Bell, ChevronLeft,
  ChevronRight, Calendar, Cpu, Shield, Settings as SettingsIcon,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, RadialBarChart, RadialBar, PolarAngleAxis,
} from "recharts";
import { useAppStore } from "@/lib/store";
import {
  adminMetrics, adminAttendanceTrend, adminClassPerformance,
  adminTeachers, adminStudents, adminClasses, adminSubjects,
  attendanceRoster, attendanceAnalytics,
} from "@/lib/mock-data";
import { MetricCard, StatusBadge, InitialsAvatar, EmptyState } from "@/components/shared";
import { PageHeader, DashCard, SectionTitle } from "../shared/DashParts";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function AdminDashboard() {
  const page = useAppStore((s) => s.dashboardPage) as
    | "overview" | "teachers" | "students" | "classes" | "subjects"
    | "attendance" | "analytics" | "reports" | "settings";

  switch (page) {
    case "overview": return <Overview />;
    case "teachers": return <Teachers />;
    case "students": return <Students />;
    case "classes": return <Classes />;
    case "subjects": return <Subjects />;
    case "attendance": return <Attendance />;
    case "analytics": return <Analytics />;
    case "reports": return <Reports />;
    case "settings": return <SettingsPage />;
    default: return <Overview />;
  }
}

// ─────────────────────────────────────────────────────────────
// Overview
// ─────────────────────────────────────────────────────────────
function Overview() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Sunrise Academy"
        subtitle="Institute-wide overview • Mumbai • Growth plan"
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm"><Download className="h-4 w-4" />Export</Button>
            <Button size="sm"><Plus className="h-4 w-4" />Add student</Button>
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {adminMetrics.map((m, i) => <MetricCard key={m.label} metric={m} index={i} />)}
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <DashCard className="lg:col-span-8 p-6">
          <SectionTitle title="Weekly attendance trend" />
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={adminAttendanceTrend}>
              <defs>
                <linearGradient id="presG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.62 0.13 162)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="oklch(0.62 0.13 162)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.005 230)" vertical={false} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
              <Tooltip contentStyle={{ background: "oklch(1 0 0)", border: "1px solid oklch(0.92 0.005 230)", borderRadius: 12, fontSize: 12 }} />
              <Area type="monotone" dataKey="present" stroke="oklch(0.62 0.13 162)" strokeWidth={2} fill="url(#presG)" name="Present" />
            </AreaChart>
          </ResponsiveContainer>
        </DashCard>

        <DashCard className="lg:col-span-4 p-6">
          <SectionTitle title="Today's rate" />
          <ResponsiveContainer width="100%" height={200}>
            <RadialBarChart innerRadius="65%" outerRadius="100%" data={[{ value: 87.4, fill: "oklch(0.62 0.13 162)" }]} startAngle={90} endAngle={-270}>
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
              <RadialBar background dataKey="value" cornerRadius={20} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="-mt-[120px] mb-[60px] text-center">
            <div className="text-3xl font-semibold tabular-nums">87.4%</div>
            <div className="text-xs text-muted-foreground">Avg attendance</div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="rounded-lg border border-border bg-background/40 p-2">
              <div className="text-sm font-semibold text-emerald-600">458</div>
              <div className="text-[10px] text-muted-foreground">Present</div>
            </div>
            <div className="rounded-lg border border-border bg-background/40 p-2">
              <div className="text-sm font-semibold text-rose-600">24</div>
              <div className="text-[10px] text-muted-foreground">Absent</div>
            </div>
          </div>
        </DashCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <DashCard className="lg:col-span-7 p-6">
          <SectionTitle title="Class performance" action={<button className="text-xs text-primary hover:underline">Sort by attendance</button>} />
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={adminClassPerformance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.005 230)" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
              <YAxis dataKey="class" type="category" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} width={48} />
              <Tooltip contentStyle={{ background: "oklch(1 0 0)", border: "1px solid oklch(0.92 0.005 230)", borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="attendance" fill="oklch(0.62 0.13 162)" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </DashCard>

        <DashCard className="lg:col-span-5 p-6">
          <SectionTitle title="At-risk students" action={<button className="text-xs text-primary hover:underline">View all</button>} />
          <ul className="space-y-2">
            {adminStudents.filter(s => s.status === "at_risk").map((s) => (
              <li key={s.id} className="flex items-center gap-3 rounded-lg border border-border bg-background/40 p-3">
                <InitialsAvatar name={s.name} color={s.avatarColor} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{s.name}</div>
                  <div className="text-xs text-muted-foreground">{s.className} • {s.rollNo}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-rose-600">{s.attendanceRate}%</div>
                  <div className="text-[10px] text-muted-foreground">attendance</div>
                </div>
              </li>
            ))}
          </ul>
          <Button variant="outline" size="sm" className="mt-3 w-full">Send intervention alert</Button>
        </DashCard>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Teachers
// ─────────────────────────────────────────────────────────────
function Teachers() {
  const [search, setSearch] = useState("");
  const filtered = adminTeachers.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Teachers"
        subtitle={`${adminTeachers.length} teachers • ${adminTeachers.filter(t => t.status === "active").length} active`}
        action={<Button size="sm"><Plus className="h-4 w-4" />Invite teacher</Button>}
      />

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search teachers by name or email..."
            className="h-10 w-full rounded-lg border border-border bg-card pl-10 pr-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <Button variant="outline" size="sm"><Filter className="h-4 w-4" />Filter</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-lift"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <InitialsAvatar name={t.name} color={t.avatarColor} />
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.email}</div>
                </div>
              </div>
              <StatusBadge status={t.status} />
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {t.subjects.map((s) => (
                <span key={s} className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center border-t border-border pt-3">
              <div>
                <div className="text-sm font-semibold tabular-nums">{t.classes.length}</div>
                <div className="text-[10px] text-muted-foreground">Classes</div>
              </div>
              <div>
                <div className="text-sm font-semibold tabular-nums">{t.students}</div>
                <div className="text-[10px] text-muted-foreground">Students</div>
              </div>
              <div>
                <div className="text-sm font-semibold tabular-nums">{t.attendanceRate}%</div>
                <div className="text-[10px] text-muted-foreground">Attendance</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <EmptyState icon={<BookOpen className="h-5 w-5" />} title="No teachers found" description="Try a different search." />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Students
// ─────────────────────────────────────────────────────────────
function Students() {
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState<string>("all");
  const classes = Array.from(new Set(adminStudents.map(s => s.className)));
  const filtered = adminStudents.filter(s =>
    (classFilter === "all" || s.className === classFilter) &&
    (s.name.toLowerCase().includes(search.toLowerCase()) || s.rollNo.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Students"
        subtitle={`${adminStudents.length} students • ${adminStudents.filter(s => s.status === "excellent").length} excellent • ${adminStudents.filter(s => s.status === "at_risk").length} at-risk`}
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm"><Download className="h-4 w-4" />Import CSV</Button>
            <Button size="sm"><Plus className="h-4 w-4" />Add student</Button>
          </div>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or roll no..."
            className="h-10 w-full rounded-lg border border-border bg-card pl-10 pr-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto scrollbar-thin">
          <button
            onClick={() => setClassFilter("all")}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-medium",
              classFilter === "all" ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground"
            )}
          >
            All
          </button>
          {classes.map((c) => (
            <button
              key={c}
              onClick={() => setClassFilter(c)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium",
                classFilter === c ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <DashCard className="overflow-hidden">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Student</th>
                <th className="px-4 py-3 text-left font-medium">Roll No</th>
                <th className="px-4 py-3 text-left font-medium">Class</th>
                <th className="px-4 py-3 text-right font-medium">Attendance</th>
                <th className="px-4 py-3 text-right font-medium">Performance</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <InitialsAvatar name={s.name} color={s.avatarColor} size="sm" />
                      <div>
                        <div className="font-medium">{s.name}</div>
                        <div className="text-[11px] text-muted-foreground">{s.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{s.rollNo}</td>
                  <td className="px-4 py-3">{s.className}</td>
                  <td className="px-4 py-3 text-right">
                    <span className={cn("font-semibold tabular-nums", s.attendanceRate < 75 ? "text-rose-600" : s.attendanceRate >= 90 ? "text-emerald-600" : "")}>
                      {s.attendanceRate}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">{s.performance}%</td>
                  <td className="px-4 py-3"><StatusBadge status={s.status} /></td>
                  <td className="px-4 py-3 text-right">
                    <button className="text-muted-foreground hover:text-foreground"><MoreHorizontal className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashCard>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Classes
// ─────────────────────────────────────────────────────────────
function Classes() {
  return (
    <div className="space-y-6">
      <PageHeader title="Classes" subtitle={`${adminClasses.length} active classes`} action={<Button size="sm"><Plus className="h-4 w-4" />Add class</Button>} />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {adminClasses.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-lift"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-semibold">{c.name}</span>
                  <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">Grade {c.grade}</span>
                </div>
                <div className="mt-0.5 text-xs text-muted-foreground">Class teacher: {c.classTeacher}</div>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-bold">
                {c.students}
              </div>
            </div>
            <div className="mt-4 border-t border-border pt-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Avg attendance</span>
                <span className={cn("font-semibold", c.avgAttendance < 80 ? "text-rose-600" : "text-emerald-600")}>{c.avgAttendance}%</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${c.avgAttendance}%` }}
                  transition={{ delay: i * 0.05 + 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className={cn("h-full rounded-full", c.avgAttendance < 80 ? "bg-rose-500" : "bg-emerald-500")}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Subjects
// ─────────────────────────────────────────────────────────────
function Subjects() {
  return (
    <div className="space-y-6">
      <PageHeader title="Subjects" subtitle={`${adminSubjects.length} subjects across all classes`} action={<Button size="sm"><Plus className="h-4 w-4" />Add subject</Button>} />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {adminSubjects.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-lift"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white" style={{ background: s.color }}>
                {s.name[0]}
              </div>
              <div>
                <div className="text-sm font-semibold">{s.name}</div>
                <div className="text-xs text-muted-foreground">{s.teacher}</div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-3 text-center">
              <div>
                <div className="text-sm font-semibold tabular-nums">{s.classes}</div>
                <div className="text-[10px] text-muted-foreground">Classes</div>
              </div>
              <div>
                <div className="text-sm font-semibold tabular-nums">{s.avgAttendance || "—"}{s.avgAttendance ? "%" : ""}</div>
                <div className="text-[10px] text-muted-foreground">Avg attendance</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Attendance — manual + AI
// ─────────────────────────────────────────────────────────────
function Attendance() {
  const [mode, setMode] = useState<"manual" | "ai">("manual");
  const [selectedClass, setSelectedClass] = useState("12-A");
  const [roster, setRoster] = useState(attendanceRoster);
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [todayLabel, setTodayLabel] = useState<string>("");
  const scanTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Format date only after mount — avoids SSR/CSR hydration mismatch
  useEffect(() => {
    setTodayLabel(new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short", year: "numeric" }));
  }, []);

  // Cancel any pending scan timer on unmount — prevents state updates on unmounted component
  useEffect(() => {
    return () => {
      if (scanTimerRef.current) {
        clearTimeout(scanTimerRef.current);
        scanTimerRef.current = null;
      }
    };
  }, []);

  const toggleStatus = (id: string) => {
    setRoster(prev => prev.map(r => r.id === id ? {
      ...r,
      status: r.status === "present" ? "absent" : r.status === "absent" ? "late" : "present",
    } : r));
  };

  const present = roster.filter(r => r.status === "present").length;
  const late = roster.filter(r => r.status === "late").length;
  const absent = roster.filter(r => r.status === "absent").length;

  const runAIScan = () => {
    setScanning(true);
    setScanProgress(0);
    // Clear any prior pending tick before starting fresh
    if (scanTimerRef.current) clearTimeout(scanTimerRef.current);
    const total = roster.filter(r => r.status !== "absent").length;
    let idx = 0;
    const tick = () => {
      if (idx >= total) {
        setScanning(false);
        scanTimerRef.current = null;
        toast.success(`AI attendance complete: ${total} students recognized`);
        return;
      }
      idx++;
      setScanProgress(Math.round((idx / total) * 100));
      scanTimerRef.current = setTimeout(tick, 80);
    };
    scanTimerRef.current = setTimeout(tick, 500);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Attendance"
        subtitle={`Class ${selectedClass}${todayLabel ? " • " + todayLabel : ""}`}
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm"><Calendar className="h-4 w-4" />Change date</Button>
            <Button size="sm"><Download className="h-4 w-4" />Export</Button>
          </div>
        }
      />

      {/* Mode tabs */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-1 shadow-soft">
          <button
            onClick={() => setMode("manual")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all",
              mode === "manual" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            Manual
          </button>
          <button
            onClick={() => setMode("ai")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all",
              mode === "ai" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <ScanFace className="h-3.5 w-3.5" />
            AI Face Recognition
          </button>
        </div>

        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="h-9 rounded-lg border border-border bg-card px-3 text-sm font-medium focus:border-primary focus:outline-none"
        >
          {["12-A", "12-B", "11-A", "11-B", "10-A", "10-B"].map((c) => (
            <option key={c} value={c}>Class {c}</option>
          ))}
        </select>

        <div className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500 pulse-dot" />Realtime sync</span>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Present", value: present, color: "emerald" },
          { label: "Late", value: late, color: "amber" },
          { label: "Absent", value: absent, color: "rose" },
          { label: "Total", value: roster.length, color: "zinc" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-4 shadow-soft">
            <div className="text-xs text-muted-foreground">{s.label}</div>
            <div className={cn(
              "mt-1 text-2xl font-semibold tabular-nums",
              s.color === "emerald" && "text-emerald-600",
              s.color === "amber" && "text-amber-600",
              s.color === "rose" && "text-rose-600",
            )}>{s.value}</div>
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {mode === "manual" ? (
          <motion.div
            key="manual"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <DashCard className="overflow-hidden">
              <div className="border-b border-border p-5">
                <SectionTitle
                  title="Tap to mark attendance"
                  action={
                    <div className="flex gap-1.5 text-[11px]">
                      <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" />Present</span>
                      <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-500" />Late</span>
                      <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-rose-500" />Absent</span>
                    </div>
                  }
                />
              </div>
              <ul className="divide-y divide-border">
                {roster.map((r, i) => (
                  <motion.li
                    key={r.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.02 }}
                    className="flex items-center gap-4 px-5 py-3 hover:bg-muted/30"
                  >
                    <span className="w-10 font-mono text-xs text-muted-foreground">{r.rollNo}</span>
                    <InitialsAvatar name={r.name} color="oklch(0.62 0.13 162)" size="sm" />
                    <div className="flex-1">
                      <div className="text-sm font-medium">{r.name}</div>
                      {r.confidence > 0 && (
                        <div className="text-[11px] text-muted-foreground">AI confidence {r.confidence}%</div>
                      )}
                    </div>
                    <div className="flex gap-1">
                      {(["present", "late", "absent"] as const).map((st) => (
                        <button
                          key={st}
                          onClick={() => toggleStatus(r.id)}
                          className={cn(
                            "rounded-md px-2.5 py-1 text-[11px] font-medium capitalize transition-all",
                            r.status === st
                              ? st === "present" ? "bg-emerald-500 text-white"
                              : st === "late" ? "bg-amber-500 text-white"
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
                <span className="text-xs text-muted-foreground">Auto-saved • Synced to all dashboards in real-time</span>
                <Button size="sm">Save attendance</Button>
              </div>
            </DashCard>
          </motion.div>
        ) : (
          <motion.div
            key="ai"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="grid gap-4 lg:grid-cols-12"
          >
            <DashCard className="lg:col-span-7 overflow-hidden">
              <div className="border-b border-border p-5">
                <SectionTitle title="AI camera" action={
                  scanning ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500 pulse-dot" />Scanning {scanProgress}%
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Cpu className="h-3 w-3" />On-device
                    </span>
                  )
                } />
              </div>
              <div className="relative aspect-video bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }} />

                {/* Animated face boxes */}
                <AnimatePresence>
                  {scanning && [0, 1, 2, 3, 4].map((idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      transition={{ delay: idx * 0.15 }}
                      className="absolute h-24 w-20 -translate-x-1/2 -translate-y-1/2 rounded-lg border-2 border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                      style={{
                        left: `${15 + idx * 18}%`,
                        top: `${30 + (idx % 3) * 20}%`,
                      }}
                    >
                      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-emerald-500 px-2 py-0.5 text-[10px] font-semibold text-white">
                        Student {idx + 1} • 9{5 + idx}.%
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {!scanning && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/20 backdrop-blur"
                    >
                      <ScanFace className="h-8 w-8 text-primary" />
                    </motion.div>
                    <p className="mt-4 text-sm font-medium text-white/80">Ready to scan</p>
                    <p className="mt-1 text-xs text-white/50">Press Start scan to begin AI attendance</p>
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

                {/* Live counter */}
                {scanning && (
                  <div className="absolute left-4 top-4 rounded-lg border border-white/10 bg-black/40 px-3 py-1.5 backdrop-blur">
                    <div className="text-[10px] uppercase tracking-wider text-white/60">Recognized</div>
                    <div className="text-lg font-semibold text-white">{Math.round((scanProgress / 100) * roster.filter(r => r.status !== "absent").length)}/{roster.filter(r => r.status !== "absent").length}</div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-border p-4">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5"><Shield className="h-3 w-3 text-primary" />Encrypted</span>
                  <span className="inline-flex items-center gap-1.5"><Cpu className="h-3 w-3 text-primary" />On-device</span>
                </div>
                <Button size="sm" onClick={runAIScan} disabled={scanning}>
                  {scanning ? (
                    <><span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />Scanning...</>
                  ) : (
                    <><Camera className="h-3.5 w-3.5" />Start scan</>
                  )}
                </Button>
              </div>
            </DashCard>

            <DashCard className="lg:col-span-5 p-5">
              <SectionTitle title="Live recognized" />
              <div className="max-h-[400px] overflow-y-auto scrollbar-thin">
                <ul className="space-y-1.5">
                  {roster.filter(r => r.status === "present").slice(0, Math.max(1, Math.round((scanProgress / 100) * roster.filter(r => r.status !== "absent").length))).map((r, i) => (
                    <motion.li
                      key={r.id}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-2.5 rounded-lg border border-border bg-background/40 px-3 py-2"
                    >
                      <InitialsAvatar name={r.name} color="oklch(0.62 0.13 162)" size="sm" />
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Weekly analytics */}
      <DashCard className="p-6">
        <SectionTitle title="Weekly attendance analytics" />
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={attendanceAnalytics}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.005 230)" vertical={false} />
            <XAxis dataKey="week" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
            <Tooltip contentStyle={{ background: "oklch(1 0 0)", border: "1px solid oklch(0.92 0.005 230)", borderRadius: 12, fontSize: 12 }} />
            <Bar dataKey="present" stackId="a" fill="oklch(0.62 0.13 162)" radius={[0, 0, 0, 0]} name="Present" />
            <Bar dataKey="absent" stackId="a" fill="oklch(0.58 0.21 25)" radius={[8, 8, 0, 0]} name="Absent" />
          </BarChart>
        </ResponsiveContainer>
      </DashCard>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Analytics
// ─────────────────────────────────────────────────────────────
function Analytics() {
  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" subtitle="Institute-wide insights across attendance, performance, and engagement." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Avg attendance", value: "87.4%", delta: "+2.1pp", icon: <ClipboardCheck className="h-4 w-4" /> },
          { label: "Top performer", value: "12-A", delta: "94%", icon: <TrendingUp className="h-4 w-4" /> },
          { label: "Improvement", value: "+3.4pp", delta: "vs last month", icon: <BarChart3 className="h-4 w-4" /> },
          { label: "At-risk", value: "3 students", delta: "-1 vs last week", icon: <AlertTriangle className="h-4 w-4" /> },
        ].map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">{m.icon}</div>
            <div className="mt-3 text-2xl font-semibold tabular-nums">{m.value}</div>
            <div className="text-xs text-muted-foreground">{m.label} • <span className="text-emerald-600">{m.delta}</span></div>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <DashCard className="p-6">
          <SectionTitle title="Class-wise attendance" />
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={adminClassPerformance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.005 230)" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
              <YAxis dataKey="class" type="category" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} width={48} />
              <Tooltip contentStyle={{ background: "oklch(1 0 0)", border: "1px solid oklch(0.92 0.005 230)", borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="attendance" fill="oklch(0.62 0.13 162)" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </DashCard>

        <DashCard className="p-6">
          <SectionTitle title="Weekly trend" />
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={adminAttendanceTrend}>
              <defs>
                <linearGradient id="rateG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.62 0.13 162)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="oklch(0.62 0.13 162)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.005 230)" vertical={false} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
              <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
              <Tooltip contentStyle={{ background: "oklch(1 0 0)", border: "1px solid oklch(0.92 0.005 230)", borderRadius: 12, fontSize: 12 }} />
              <Area type="monotone" dataKey="rate" stroke="oklch(0.62 0.13 162)" strokeWidth={2} fill="url(#rateG)" name="Attendance %" />
            </AreaChart>
          </ResponsiveContainer>
        </DashCard>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Reports + Settings
// ─────────────────────────────────────────────────────────────
function Reports() {
  return (
    <div className="space-y-6">
      <PageHeader title="Reports" subtitle="Institute-level reports for management, parents, and audits." action={<Button size="sm"><Plus className="h-4 w-4" />New report</Button>} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[
          { t: "Daily attendance summary", d: "Class-wise present/absent counts with timestamps.", icon: <ClipboardCheck className="h-4 w-4" />, color: "bg-emerald-500/10 text-emerald-600" },
          { t: "Monthly attendance sheet", d: "Student × day grid for the whole month. Printable.", icon: <Calendar className="h-4 w-4" />, color: "bg-purple-500/10 text-purple-600" },
          { t: "At-risk students report", d: "Students below 75% attendance with intervention status.", icon: <AlertTriangle className="h-4 w-4" />, color: "bg-rose-500/10 text-rose-600" },
          { t: "Teacher performance", d: "Per-teacher attendance rate, classes handled, students taught.", icon: <BookOpen className="h-4 w-4" />, color: "bg-amber-500/10 text-amber-600" },
          { t: "Parent portal report", d: "PDF for parents showing their child's monthly attendance.", icon: <FileText className="h-4 w-4" />, color: "bg-sky-500/10 text-sky-600" },
          { t: "GST invoice export", d: "All GST-compliant invoices for the selected period.", icon: <FileText className="h-4 w-4" />, color: "bg-zinc-500/10 text-zinc-600" },
        ].map((r, i) => (
          <motion.div
            key={r.t}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ y: -2 }}
            className="cursor-pointer rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-lift"
            onClick={() => toast.success(`Generating "${r.t}"...`)}
          >
            <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", r.color)}>{r.icon}</div>
            <h3 className="mt-3 text-sm font-semibold">{r.t}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{r.d}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" subtitle="Manage your institute profile, branding, and preferences." />
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { t: "Institute profile", d: "Name, address, contact, logo.", icon: <GraduationCap className="h-4 w-4" /> },
          { t: "Academic year", d: "Terms, holidays, exam schedule.", icon: <Calendar className="h-4 w-4" /> },
          { t: "Branding", d: "Logo, colors, parent portal URL.", icon: <SettingsIcon className="h-4 w-4" /> },
          { t: "Notifications", d: "Email & SMS templates, alert rules.", icon: <Bell className="h-4 w-4" /> },
          { t: "Billing", d: "Subscription, invoices, payment method.", icon: <FileText className="h-4 w-4" /> },
          { t: "Access control", d: "Role permissions, audit log.", icon: <Shield className="h-4 w-4" /> },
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
    </div>
  );
}
