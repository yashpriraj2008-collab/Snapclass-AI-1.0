"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, BookOpen, GraduationCap, ClipboardCheck, BarChart3, FileText,
  Plus, Download, Search, Filter, Camera, ScanFace, CheckCircle2, X,
  Clock, MoreHorizontal, TrendingUp, AlertTriangle, Bell, ChevronLeft,
  ChevronRight, Calendar, Cpu, Shield, Settings as SettingsIcon,
  QrCode, UserCheck, XCircle, CalendarDays, PlusCircle, Share2,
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
import { PageHeader, DashCard, SectionTitle, AnimatedRow } from "../shared/DashParts";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { NotificationsPage, SessionsCard } from "../shared/ExtraPages";
import { useDebounce } from "@/lib/hooks/useDebounce";
import { CreateModal, ImportModal, downloadReport } from "../shared/ActionModals";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AdminDashboard() {
  const page = useAppStore((s) => s.dashboardPage) as
    | "overview" | "teachers" | "students" | "classes" | "subjects"
    | "attendance" | "analytics" | "reports" | "billing" | "notifications" | "settings";

  switch (page) {
    case "overview": return <Overview />;
    case "teachers": return <Teachers />;
    case "students": return <Students />;
    case "classes": return <Classes />;
    case "subjects": return <Subjects />;
    case "attendance": return <Attendance />;
    case "analytics": return <Analytics />;
    case "reports": return <Reports />;
    case "billing": return <BillingPage />;
    case "notifications": return <NotificationsPage roleLabel="admin" />;
    case "settings": return <SettingsPage />;
    default: return <Overview />;
  }
}

// ─────────────────────────────────────────────────────────────
// Overview
// ─────────────────────────────────────────────────────────────
function Overview() {
  const [showEdit, setShowEdit] = useState(false);
  const setupSteps = [
    { label: "Class created", done: true },
    { label: "Subject added", done: true },
    { label: "Teacher added", done: true },
    { label: "Teacher assigned", done: true },
    { label: "Student added", done: true },
  ];
  return (
    <div className="space-y-6">
      <PageHeader
        title="Sunrise Academy"
        subtitle="Institute-wide overview • Mumbai • Growth plan"
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowEdit(true)}><SettingsIcon className="h-4 w-4" />Edit Profile</Button>
            <Button variant="outline" size="sm" onClick={() => downloadReport("admin-overview", "csv")}><Download className="h-4 w-4" />Export</Button>
            <Button size="sm" onClick={() => toast.success("Add student form opened!")}><Plus className="h-4 w-4" />Add student</Button>
          </div>
        }
      />

      {/* Setup Progress wizard */}
      <DashCard className="p-5">
        <SectionTitle title="Setup Progress" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {setupSteps.map((step, i) => (
            <div key={step.label} className="text-center">
              <div className="text-[11px] font-semibold text-muted-foreground mb-1">{step.label}</div>
              <div className={cn("text-base font-bold", step.done ? "text-emerald-600" : "text-amber-500")}>
                {step.done ? "Done" : "Pending"}
              </div>
            </div>
          ))}
        </div>
      </DashCard>

      <motion.div initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {adminMetrics.map((m, i) => <MetricCard key={m.label} metric={m} index={i} />)}
      </motion.div>

      <div className="grid gap-4 lg:grid-cols-12">
        <DashCard className="lg:col-span-8 p-6">
          <SectionTitle title="Weekly attendance trend" />
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={adminAttendanceTrend}>
              <defs>
                <linearGradient id="presG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.55 0.22 277)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="oklch(0.55 0.22 277)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.005 230)" vertical={false} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
              <Tooltip contentStyle={{ background: "oklch(1 0 0)", border: "1px solid oklch(0.92 0.005 230)", borderRadius: 12, fontSize: 12 }} />
              <Area type="monotone" dataKey="present" stroke="oklch(0.55 0.22 277)" strokeWidth={2} fill="url(#presG)" name="Present" />
            </AreaChart>
          </ResponsiveContainer>
        </DashCard>

        <DashCard className="lg:col-span-4 p-6">
          <SectionTitle title="Today's rate" />
          <ResponsiveContainer width="100%" height={200}>
            <RadialBarChart innerRadius="65%" outerRadius="100%" data={[{ value: 87.4, fill: "oklch(0.55 0.22 277)" }]} startAngle={90} endAngle={-270}>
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
              <Bar dataKey="attendance" fill="oklch(0.55 0.22 277)" radius={[0, 8, 8, 0]} />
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
          <Button variant="outline" size="sm" className="mt-3 w-full" onClick={() => toast.success("Intervention alerts sent to 3 parents via WhatsApp + Email")}>Send intervention alert</Button>
        </DashCard>
      </div>

      {/* Edit Institute Profile Modal */}
      <CreateModal
        open={showEdit}
        onClose={() => setShowEdit(false)}
        title="Edit Institute Profile"
        fields={[
          { key: "name", label: "Institute Name", placeholder: "Sunrise Academy", required: true },
          { key: "city", label: "City", placeholder: "Mumbai" },
          { key: "state", label: "State", placeholder: "Maharashtra" },
          { key: "admin_name", label: "Admin Name", placeholder: "Priya Admin" },
          { key: "admin_email", label: "Admin Email", type: "email", placeholder: "admin@sunrise.edu" },
          { key: "admin_phone", label: "Admin Phone", placeholder: "+91 98765 43210" },
          { key: "plan", label: "Plan (Starter/Growth/Scale/Enterprise)", placeholder: "Growth" },
        ]}
        onSubmit={(data) => toast.success(`Institute profile updated — ${data.name || "Sunrise Academy"}`)}
      />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Teachers
// ─────────────────────────────────────────────────────────────
function Teachers() {
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const debouncedSearch = useDebounce(search, 200);
  const filtered = useMemo(() => adminTeachers.filter(t =>
    t.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    t.email.toLowerCase().includes(debouncedSearch.toLowerCase())
  ), [debouncedSearch]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Teachers"
        subtitle={`${adminTeachers.length} teachers • ${adminTeachers.filter(t => t.status === "active").length} active`}
        action={<Button size="sm" onClick={() => setShowAdd(true)}><Plus className="h-4 w-4" />Invite teacher</Button>}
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
            className="rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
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
      <CreateModal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Teacher"
        fields={[
          { key: "name", label: "Full Name", placeholder: "Dr. Anil Sharma", required: true },
          { key: "email", label: "Email", type: "email", placeholder: "anil@school.edu", required: true },
          { key: "phone", label: "Phone", placeholder: "+91 98765 43210" },
          { key: "subjects", label: "Subjects (comma-separated)", placeholder: "Mathematics, Statistics" },
        ]}
        onSubmit={(data) => toast.success(`Teacher "${data.name || "New Teacher"}" added successfully!`)}
      />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Students
// ─────────────────────────────────────────────────────────────
function Students() {
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState<string>("all");
  const [showAdd, setShowAdd] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const debouncedSearch = useDebounce(search, 200);
  const classes = useMemo(() => Array.from(new Set(adminStudents.map(s => s.className))), []);
  const filtered = useMemo(() => adminStudents.filter(s =>
    (classFilter === "all" || s.className === classFilter) &&
    (s.name.toLowerCase().includes(debouncedSearch.toLowerCase()) || s.rollNo.toLowerCase().includes(debouncedSearch.toLowerCase()))
  ), [debouncedSearch, classFilter]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Students"
        subtitle={`${adminStudents.length} students • ${adminStudents.filter(s => s.status === "excellent").length} excellent • ${adminStudents.filter(s => s.status === "at_risk").length} at-risk`}
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowImport(true)}><Download className="h-4 w-4" />Import CSV</Button>
            <Button size="sm" onClick={() => setShowAdd(true)}><Plus className="h-4 w-4" />Add student</Button>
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
              {filtered.map((s, i) => (
                <AnimatedRow key={s.id} index={i} className="hover:bg-muted/30">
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
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="text-muted-foreground hover:text-foreground"><MoreHorizontal className="h-4 w-4" /></button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => toast.info(`Viewing ${s.name}`)}>View Profile</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toast.info(`Editing ${s.name}`)}>Edit Student</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toast.success(`Attendance report for ${s.name} downloaded`)}>Download Report</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-rose-600 focus:text-rose-600" onClick={() => toast.info(`Remove ${s.name}?`)}>
                          Remove Student
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </AnimatedRow>
              ))}
            </tbody>
          </table>
        </div>
      </DashCard>
      <CreateModal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Student"
        fields={[
          { key: "name", label: "Full Name", placeholder: "Aarav Mehta", required: true },
          { key: "roll_no", label: "Roll Number", placeholder: "SC001", required: true },
          { key: "email", label: "Email", type: "email", placeholder: "aarav@student.edu" },
          { key: "class_name", label: "Class", placeholder: "12-A" },
        ]}
        onSubmit={(data) => toast.success(`Student "${data.name || "New Student"}" added successfully!`)}
      />
      <ImportModal open={showImport} onClose={() => setShowImport(false)} onImport={(file) => toast.success(`Importing ${file.name}... ${file.size} bytes`)} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Classes
// ─────────────────────────────────────────────────────────────
function Classes() {
  const [showAdd, setShowAdd] = useState(false);
  return (
    <div className="space-y-6">
      <PageHeader title="Classes" subtitle={`${adminClasses.length} active classes`} action={<Button size="sm" onClick={() => setShowAdd(true)}><Plus className="h-4 w-4" />Add class</Button>} />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {adminClasses.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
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
      <CreateModal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Class"
        fields={[
          { key: "name", label: "Class Name", placeholder: "12-A Science", required: true },
          { key: "grade", label: "Grade", placeholder: "12" },
          { key: "section", label: "Section", placeholder: "A" },
        ]}
        onSubmit={(data) => toast.success(`Class "${data.name || "New Class"}" created successfully!`)}
      />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Subjects
// ─────────────────────────────────────────────────────────────
function Subjects() {
  const [showAdd, setShowAdd] = useState(false);
  return (
    <div className="space-y-6">
      <PageHeader title="Subjects" subtitle={`${adminSubjects.length} subjects across all classes`} action={<Button size="sm" onClick={() => setShowAdd(true)}><Plus className="h-4 w-4" />Add subject</Button>} />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {adminSubjects.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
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
      <CreateModal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Subject"
        fields={[
          { key: "name", label: "Subject Name", placeholder: "Mathematics", required: true },
          { key: "code", label: "Subject Code", placeholder: "MAT10" },
          { key: "class_id", label: "Class", placeholder: "12-A" },
          { key: "teacher_id", label: "Teacher", placeholder: "Dr. Anil Sharma" },
        ]}
        onSubmit={(data) => toast.success(`Subject "${data.name || "New Subject"}" created successfully!`)}
      />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Attendance — manual + AI
// ─────────────────────────────────────────────────────────────
function Attendance() {
  const [mode, setMode] = useState<"manual" | "ai" | "qr" | "self" | "late" | "leave" | "holiday">("manual");
  const [selectedClass, setSelectedClass] = useState("12-A");
  const [roster, setRoster] = useState(attendanceRoster);
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [todayLabel, setTodayLabel] = useState<string>("");
  const [qrCode, setQrCode] = useState<string>("SC-12A-DEMO01");
  const scanTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Format date + generate stable QR only after mount — avoids SSR/CSR hydration mismatch
  useEffect(() => {
    setTodayLabel(new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short", year: "numeric" }));
    setQrCode("SC-12A-" + Math.random().toString(36).slice(2, 8).toUpperCase());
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
        <div className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-1 shadow-soft overflow-x-auto scrollbar-thin max-w-full">
          {[
            { k: "manual", label: "Manual", icon: <CheckCircle2 className="h-3.5 w-3.5" /> },
            { k: "ai", label: "AI Face", icon: <ScanFace className="h-3.5 w-3.5" /> },
            { k: "qr", label: "QR Code", icon: <QrCode className="h-3.5 w-3.5" /> },
            { k: "self", label: "Self", icon: <UserCheck className="h-3.5 w-3.5" /> },
            { k: "late", label: "Late Arrival", icon: <Clock className="h-3.5 w-3.5" /> },
            { k: "leave", label: "Leave", icon: <FileText className="h-3.5 w-3.5" /> },
            { k: "holiday", label: "Holidays", icon: <Calendar className="h-3.5 w-3.5" /> },
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setMode(t.k as typeof mode)}
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all sm:text-sm sm:px-3.5",
                mode === t.k ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t.icon}
              <span className="hidden sm:inline">{t.label}</span>
              <span className="sm:hidden">{t.label.split(" ")[0]}</span>
            </button>
          ))}
        </div>

        {(mode === "manual" || mode === "ai" || mode === "self" || mode === "late") && (
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="h-9 rounded-lg border border-border bg-card px-3 text-sm font-medium focus:border-primary focus:outline-none"
          >
            {["12-A", "12-B", "11-A", "11-B", "10-A", "10-B"].map((c) => (
              <option key={c} value={c}>Class {c}</option>
            ))}
          </select>
        )}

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
                    <InitialsAvatar name={r.name} color="oklch(0.55 0.22 277)" size="sm" />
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
          </motion.div>
        )}

        {/* QR Attendance */}
        {mode === "qr" && (
          <motion.div
            key="qr"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="grid gap-4 lg:grid-cols-12"
          >
            <DashCard className="lg:col-span-5 p-8 flex flex-col items-center justify-center text-center">
              <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-3">
                Class {selectedClass} • Today's QR
              </div>
              <div className="rounded-3xl border-4 border-foreground p-4 bg-white shadow-lift">
                <QRPlaceholder code={qrCode} />
              </div>
              <div className="mt-4 font-mono text-lg font-semibold tracking-widest">{qrCode}</div>
              <p className="mt-2 text-xs text-muted-foreground max-w-xs">
                Students scan this code with the SnapClass app to mark themselves present. Code refreshes every 5 minutes.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" /> Refreshes in 3:42
              </div>
              <Button size="sm" className="mt-4" onClick={() => toast.success("QR code refreshed")}>
                <QrCode className="h-3.5 w-3.5" /> Refresh now
              </Button>
            </DashCard>

            <DashCard className="lg:col-span-7 p-6">
              <SectionTitle title="Live check-ins" action={<span className="text-xs text-muted-foreground">{present} checked in</span>} />
              <div className="max-h-[400px] overflow-y-auto scrollbar-thin">
                <ul className="space-y-1.5">
                  {roster.filter(r => r.status === "present").slice(0, 8).map((r, i) => (
                    <motion.li
                      key={r.id}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-3 rounded-lg border border-border bg-background/40 px-3 py-2"
                    >
                      <InitialsAvatar name={r.name} color="oklch(0.55 0.22 277)" size="sm" />
                      <div className="flex-1 min-w-0">
                        <div className="truncate text-sm font-medium">{r.name}</div>
                        <div className="text-[11px] text-muted-foreground">Scanned at 0{8 + i}:{(15 + i * 3).toString().padStart(2, "0")} AM</div>
                      </div>
                      <QrCode className="h-4 w-4 text-primary" />
                    </motion.li>
                  ))}
                </ul>
              </div>
            </DashCard>
          </motion.div>
        )}

        {/* Self Attendance */}
        {mode === "self" && (
          <motion.div
            key="self"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="grid gap-4 lg:grid-cols-12"
          >
            <DashCard className="lg:col-span-12 p-6">
              <SectionTitle
                title="Self-attendance requests"
                action={<span className="text-xs text-muted-foreground">Pending: 2 • Approved today: 8</span>}
              />
              <p className="text-xs text-muted-foreground mb-4">Students self-mark attendance from their app — admin approves/rejects.</p>
              <ul className="space-y-2">
                {[
                  { name: "Aarav Mehta", roll: "SC001", class: "12-A", time: "08:28 AM", reason: "Reached class on time", status: "pending" },
                  { name: "Diya Sharma", roll: "SC002", class: "12-A", time: "08:31 AM", reason: "Bus was late", status: "pending" },
                  { name: "Kabir Singh", roll: "SC007", class: "11-A", time: "08:33 AM", reason: "On time", status: "approved" },
                  { name: "Saanvi Desai", roll: "SC008", class: "11-A", time: "08:35 AM", reason: "Doctor appointment, came late", status: "approved" },
                  { name: "Reyansh Kumar", roll: "SC009", class: "10-A", time: "08:40 AM", reason: "Traffic", status: "rejected" },
                ].map((r, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3"
                  >
                    <InitialsAvatar name={r.name} color="oklch(0.55 0.22 277)" size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{r.name}</span>
                        <span className="font-mono text-[10px] text-muted-foreground">{r.roll}</span>
                        <span className="text-[10px] text-muted-foreground">• Class {r.class} • {r.time}</span>
                      </div>
                      <div className="text-[11px] text-muted-foreground truncate">Reason: {r.reason}</div>
                    </div>
                    {r.status === "pending" ? (
                      <div className="flex gap-1.5">
                        <Button size="sm" className="h-7 px-2.5 text-xs" onClick={() => toast.success(`Approved: ${r.name} — attendance marked present`)}>
                          <CheckCircle2 className="h-3 w-3" /> Approve
                        </Button>
                        <Button size="sm" variant="outline" className="h-7 px-2.5 text-xs" onClick={() => toast.info(`Rejected: ${r.name} — marked absent`)}>
                          <XCircle className="h-3 w-3" /> Reject
                        </Button>
                      </div>
                    ) : (
                      <span className={cn(
                        "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                        r.status === "approved" ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                        : "bg-rose-500/10 text-rose-700 dark:text-rose-400"
                      )}>
                        {r.status}
                      </span>
                    )}
                  </motion.li>
                ))}
              </ul>
            </DashCard>
          </motion.div>
        )}

        {/* Late Arrival */}
        {mode === "late" && (
          <motion.div
            key="late"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <DashCard className="p-6">
              <SectionTitle title="Late arrivals — today" action={<span className="text-xs text-amber-600 font-medium">2 late</span>} />
              <ul className="space-y-2">
                {[
                  { name: "Saanvi Desai", roll: "SC008", class: "11-A", time: "08:52 AM", delay: "17 min", reason: "School bus breakdown" },
                  { name: "Myra Iyer", roll: "SC010", class: "10-B", time: "09:01 AM", delay: "26 min", reason: "Family emergency" },
                ].map((r, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{r.name}</span>
                        <span className="font-mono text-[10px] text-muted-foreground">{r.roll}</span>
                        <span className="text-[10px] text-muted-foreground">• Class {r.class}</span>
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        Arrived at <span className="font-medium text-amber-700 dark:text-amber-400">{r.time}</span> ({r.delay} late) — {r.reason}
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => toast.success("Student marked as late")}>Mark late</Button>
                  </motion.li>
                ))}
              </ul>
            </DashCard>
          </motion.div>
        )}

        {/* Leave Requests */}
        {mode === "leave" && (
          <motion.div
            key="leave"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <DashCard className="p-6">
              <SectionTitle title="Leave requests" action={<Button size="sm" variant="outline" onClick={() => toast.info("Leave request form opened")}><PlusCircle className="h-3.5 w-3.5" />New request</Button>} />
              <ul className="space-y-2">
                {[
                  { name: "Aarav Mehta", roll: "SC001", class: "12-A", from: "Jun 28", to: "Jun 29", type: "Medical", reason: "Dental surgery — doctor's note attached", status: "pending" },
                  { name: "Diya Sharma", roll: "SC002", class: "12-A", from: "Jul 3", to: "Jul 3", type: "Family", reason: "Sister's wedding", status: "pending" },
                  { name: "Vivaan Gupta", roll: "SC003", class: "12-A", from: "Jun 20", to: "Jun 22", type: "Medical", reason: "Fever", status: "approved" },
                  { name: "Ishita Nair", roll: "SC006", class: "12-B", from: "Jun 18", to: "Jun 19", type: "Personal", reason: "Family function", status: "rejected" },
                ].map((r, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="rounded-xl border border-border bg-background/40 p-3"
                  >
                    <div className="flex items-start gap-3">
                      <InitialsAvatar name={r.name} color="oklch(0.55 0.22 277)" size="sm" />
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium">{r.name}</span>
                          <span className="font-mono text-[10px] text-muted-foreground">{r.roll}</span>
                          <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium">{r.type}</span>
                          <span className="text-[10px] text-muted-foreground">• {r.from} → {r.to}</span>
                        </div>
                        <div className="text-[11px] text-muted-foreground mt-0.5">{r.reason}</div>
                      </div>
                      {r.status === "pending" ? (
                        <div className="flex gap-1.5">
                          <Button size="sm" className="h-7 px-2.5 text-xs" onClick={() => toast.success(`Leave approved for ${r.name} — parents notified via WhatsApp`)}>
                            <CheckCircle2 className="h-3 w-3" /> Approve
                          </Button>
                          <Button size="sm" variant="outline" className="h-7 px-2.5 text-xs" onClick={() => toast.info(`Leave rejected for ${r.name} — student notified`)}>
                            <XCircle className="h-3 w-3" /> Reject
                          </Button>
                        </div>
                      ) : (
                        <span className={cn(
                          "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                          r.status === "approved" ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                          : "bg-rose-500/10 text-rose-700 dark:text-rose-400"
                        )}>
                          {r.status}
                        </span>
                      )}
                    </div>
                  </motion.li>
                ))}
              </ul>
            </DashCard>
          </motion.div>
        )}

        {/* Holiday Calendar */}
        {mode === "holiday" && (
          <motion.div
            key="holiday"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <DashCard className="p-6">
              <SectionTitle title="Holiday calendar 2026" action={<Button size="sm" onClick={() => toast.success("Add holiday form opened!")}><PlusCircle className="h-3.5 w-3.5" />Add holiday</Button>} />
              <div className="grid gap-2">
                {[
                  { date: "Jul 4", day: "Friday", name: "Guru Purnima", type: "Religious", classes: "All" },
                  { date: "Aug 15", day: "Saturday", name: "Independence Day", type: "National", classes: "All" },
                  { date: "Aug 19", day: "Wednesday", name: "Janmashtami", type: "Religious", classes: "All" },
                  { date: "Oct 2", day: "Friday", name: "Gandhi Jayanti", type: "National", classes: "All" },
                  { date: "Oct 24", day: "Saturday", name: "Diwali break starts", type: "Festival", classes: "All" },
                  { date: "Nov 1", day: "Sunday", name: "Diwali break ends", type: "Festival", classes: "All" },
                  { date: "Dec 25", day: "Friday", name: "Christmas", type: "Religious", classes: "All" },
                ].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="flex items-center gap-4 rounded-xl border border-border bg-background/40 p-3 hover:bg-muted/40"
                  >
                    <div className="flex w-14 shrink-0 flex-col items-center rounded-lg bg-primary/10 px-2 py-1.5 text-primary">
                      <span className="text-[10px] font-medium uppercase">{h.day.slice(0, 3)}</span>
                      <span className="text-lg font-semibold leading-none">{h.date.split(" ")[1]}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{h.name}</span>
                        <span className={cn(
                          "rounded-md px-1.5 py-0.5 text-[10px] font-medium",
                          h.type === "National" && "bg-sky-500/10 text-sky-700 dark:text-sky-400",
                          h.type === "Religious" && "bg-purple-500/10 text-purple-700 dark:text-purple-400",
                          h.type === "Festival" && "bg-amber-500/10 text-amber-700 dark:text-amber-400"
                        )}>
                          {h.type}
                        </span>
                      </div>
                      <div className="text-[11px] text-muted-foreground">{h.date} • {h.day} • {h.classes} classes</div>
                    </div>
                    <CalendarDays className="h-4 w-4 text-muted-foreground" />
                  </motion.div>
                ))}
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
            <Bar dataKey="present" stackId="a" fill="oklch(0.55 0.22 277)" radius={[0, 0, 0, 0]} name="Present" />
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

      <motion.div initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
      </motion.div>

      <div className="grid gap-4 lg:grid-cols-2">
        <DashCard className="p-6">
          <SectionTitle title="Class-wise attendance" />
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={adminClassPerformance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.005 230)" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
              <YAxis dataKey="class" type="category" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} width={48} />
              <Tooltip contentStyle={{ background: "oklch(1 0 0)", border: "1px solid oklch(0.92 0.005 230)", borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="attendance" fill="oklch(0.55 0.22 277)" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </DashCard>

        <DashCard className="p-6">
          <SectionTitle title="Weekly trend" />
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={adminAttendanceTrend}>
              <defs>
                <linearGradient id="rateG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.55 0.22 277)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="oklch(0.55 0.22 277)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.005 230)" vertical={false} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
              <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
              <Tooltip contentStyle={{ background: "oklch(1 0 0)", border: "1px solid oklch(0.92 0.005 230)", borderRadius: 12, fontSize: 12 }} />
              <Area type="monotone" dataKey="rate" stroke="oklch(0.55 0.22 277)" strokeWidth={2} fill="url(#rateG)" name="Attendance %" />
            </AreaChart>
          </ResponsiveContainer>
        </DashCard>
      </div>

      {/* Heat map */}
      <DashCard className="p-6">
        <SectionTitle
          title="Attendance heat map"
          action={<span className="text-xs text-muted-foreground">Last 4 weeks × 7 days</span>}
        />
        <AttendanceHeatmap />
      </DashCard>

      {/* Top + Low students */}
      <div className="grid gap-4 lg:grid-cols-2">
        <DashCard className="p-6">
          <SectionTitle title="Top attendees" action={<button className="text-xs text-primary hover:underline">View all</button>} />
          <ul className="space-y-2">
            {adminStudents.filter(s => s.status === "excellent").slice(0, 4).map((s, i) => (
              <motion.li
                key={s.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 rounded-lg border border-border bg-background/40 p-3"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-500/15 text-xs font-bold text-amber-700 dark:text-amber-400">
                  {i + 1}
                </div>
                <InitialsAvatar name={s.name} color={s.avatarColor} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="truncate text-sm font-medium">{s.name}</div>
                  <div className="text-[11px] text-muted-foreground">{s.className} • {s.rollNo}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-emerald-600">{s.attendanceRate}%</div>
                  <div className="text-[10px] text-muted-foreground">attendance</div>
                </div>
              </motion.li>
            ))}
          </ul>
        </DashCard>

        <DashCard className="p-6">
          <SectionTitle title="Low attendance" action={<button className="text-xs text-rose-600 hover:underline">Send alerts</button>} />
          <ul className="space-y-2">
            {adminStudents.filter(s => s.status === "at_risk").map((s, i) => (
              <motion.li
                key={s.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 rounded-lg border border-rose-500/20 bg-rose-500/5 p-3"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-500/15 text-xs font-bold text-rose-600">
                  <AlertTriangle className="h-3.5 w-3.5" />
                </div>
                <InitialsAvatar name={s.name} color={s.avatarColor} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="truncate text-sm font-medium">{s.name}</div>
                  <div className="text-[11px] text-muted-foreground">{s.className} • {s.rollNo}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-rose-600">{s.attendanceRate}%</div>
                  <div className="text-[10px] text-muted-foreground">below 75%</div>
                </div>
              </motion.li>
            ))}
          </ul>
        </DashCard>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Attendance heatmap (CSS grid, deterministic data)
// ─────────────────────────────────────────────────────────────
function AttendanceHeatmap() {
  // Deterministic 7×28 grid (4 weeks × 7 days × institute avg)
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const cells: number[] = [];
  let seed = 42;
  for (let i = 0; i < 28; i++) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    cells.push(70 + (seed >> 8) % 30); // 70-99
  }

  const color = (v: number) => {
    if (v >= 95) return "bg-emerald-500";
    if (v >= 90) return "bg-emerald-400";
    if (v >= 85) return "bg-emerald-300";
    if (v >= 80) return "bg-amber-400";
    if (v >= 75) return "bg-amber-500";
    return "bg-rose-500";
  };

  return (
    <div className="space-y-2">
      <div className="flex gap-1">
        <div className="w-10 shrink-0" />
        <div className="flex flex-1 gap-1">
          {["W1", "W2", "W3", "W4"].map((w) => (
            <div key={w} className="flex-1 text-center text-[10px] font-medium text-muted-foreground">{w}</div>
          ))}
        </div>
      </div>
      {days.map((d, di) => (
        <div key={d} className="flex items-center gap-1">
          <div className="w-10 shrink-0 text-[11px] font-medium text-muted-foreground">{d}</div>
          <div className="flex flex-1 gap-1">
            {Array.from({ length: 4 }).map((_, ci) => {
              const idx = ci * 7 + di;
              const v = cells[idx];
              return (
                <div
                  key={ci}
                  className={cn("group relative flex-1 aspect-square rounded-md transition-transform hover:scale-110", color(v))}
                  title={`${d} W${ci + 1}: ${v}%`}
                />
              );
            })}
          </div>
        </div>
      ))}
      <div className="mt-3 flex items-center justify-end gap-1.5 text-[10px] text-muted-foreground">
        Less
        <div className="h-2.5 w-2.5 rounded bg-rose-500" />
        <div className="h-2.5 w-2.5 rounded bg-amber-500" />
        <div className="h-2.5 w-2.5 rounded bg-emerald-300" />
        <div className="h-2.5 w-2.5 rounded bg-emerald-400" />
        <div className="h-2.5 w-2.5 rounded bg-emerald-500" />
        More
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Reports + Settings
// ─────────────────────────────────────────────────────────────
function Reports() {
  const reportTypes = [
    { t: "Daily attendance summary", d: "Class-wise present/absent counts with timestamps.", icon: <ClipboardCheck className="h-4 w-4" />, color: "bg-emerald-500/10 text-emerald-600" },
    { t: "Monthly attendance sheet", d: "Student × day grid for the whole month. Printable.", icon: <Calendar className="h-4 w-4" />, color: "bg-purple-500/10 text-purple-600" },
    { t: "At-risk students report", d: "Students below 75% attendance with intervention status.", icon: <AlertTriangle className="h-4 w-4" />, color: "bg-rose-500/10 text-rose-600" },
    { t: "Teacher performance", d: "Per-teacher attendance rate, classes handled, students taught.", icon: <BookOpen className="h-4 w-4" />, color: "bg-amber-500/10 text-amber-600" },
    { t: "Parent portal report", d: "PDF for parents showing their child's monthly attendance.", icon: <FileText className="h-4 w-4" />, color: "bg-sky-500/10 text-sky-600" },
    { t: "GST invoice export", d: "All GST-compliant invoices for the selected period.", icon: <FileText className="h-4 w-4" />, color: "bg-zinc-500/10 text-zinc-600" },
  ];
  const [selected, setSelected] = useState<string | null>(null);
  const [period, setPeriod] = useState("All Time");
  const formats = ["PDF", "Excel", "CSV", "Print", "Email", "Share"];
  const scopes = ["Student", "Teacher", "Class", "Institute", "Monthly", "Weekly", "Yearly"];
  const periods = ["All Time", "Today", "This Week", "This Month", "Last Month", "Custom"];

  return (
    <div className="space-y-6">
      <PageHeader title="Reports" subtitle="Institute-level reports for management, parents, and audits." action={<Button size="sm" onClick={() => toast.info("Report builder opened!")}><Plus className="h-4 w-4" />New report</Button>} />

      {/* Period filter */}
      <div className="flex items-center gap-3">
        <label className="text-xs font-medium text-muted-foreground">Period:</label>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="h-9 rounded-lg border border-border bg-card px-3 text-sm font-medium focus:border-primary focus:outline-none"
        >
          {periods.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
        {period === "Custom" && (
          <div className="flex items-center gap-2">
            <input type="date" className="h-9 rounded-lg border border-border bg-card px-3 text-sm" />
            <span className="text-xs text-muted-foreground">to</span>
            <input type="date" className="h-9 rounded-lg border border-border bg-card px-3 text-sm" />
          </div>
        )}
      </div>

      {/* Report types grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reportTypes.map((r, i) => (
          <motion.div
            key={r.t}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ y: -2 }}
            onClick={() => setSelected(r.t === selected ? null : r.t)}
            className={cn(
              "cursor-pointer rounded-2xl border bg-card p-5 shadow-soft transition-all",
              selected === r.t ? "border-primary shadow-glow" : "border-border hover:shadow-lift"
            )}
          >
            <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", r.color)}>{r.icon}</div>
            <h3 className="mt-3 text-sm font-semibold">{r.t}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{r.d}</p>
            {selected === r.t && (
              <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                <CheckCircle2 className="h-3 w-3" /> Selected
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Export panel (slides in when a report is selected) */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="export-panel"
            initial={{ opacity: 0, y: 12, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -12, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <DashCard className="p-6">
              <SectionTitle
                title={`Export — ${selected}`}
                action={<button onClick={() => setSelected(null)} className="text-xs text-muted-foreground hover:text-foreground"><X className="h-3.5 w-3.5" /></button>}
              />

              {/* Scope */}
              <div className="mb-4">
                <label className="text-xs font-medium text-muted-foreground">Scope</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {scopes.map((s) => (
                    <button
                      key={s}
                      onClick={() => toast.info(`Scope selected: ${s}`)}
                      className="rounded-full border border-border bg-background/40 px-3 py-1 text-xs font-medium text-muted-foreground hover:border-primary hover:text-foreground transition-colors hover:bg-primary/5"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Format options */}
              <div>
                <label className="text-xs font-medium text-muted-foreground">Export format</label>
                <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {formats.map((f) => {
                    const icons: Record<string, React.ReactNode> = {
                      PDF: <FileText className="h-4 w-4" />,
                      Excel: <FileText className="h-4 w-4" />,
                      CSV: <FileText className="h-4 w-4" />,
                      Print: <FileText className="h-4 w-4" />,
                      Email: <Bell className="h-4 w-4" />,
                      Share: <Share2 className="h-4 w-4" />,
                    };
                    return (
                      <button
                        key={f}
                        onClick={() => toast.success(`Exporting "${selected}" as ${f}...`)}
                        className="flex flex-col items-center gap-1.5 rounded-xl border border-border bg-background/40 p-3 text-xs font-medium text-muted-foreground transition-all hover:border-primary hover:text-foreground hover:shadow-soft"
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          {icons[f]}
                        </div>
                        {f}
                      </button>
                    );
                  })}
                </div>
              </div>
            </DashCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Billing & Plan
// ─────────────────────────────────────────────────────────────
function BillingPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Billing & Plan" subtitle="Manage your subscription, usage, and payment methods." />

      {/* Current Plan */}
      <DashCard className="p-6">
        <SectionTitle title="Current Plan" />
        <div className="flex items-center justify-between rounded-xl border border-border bg-muted/30 p-4">
          <div>
            <div className="text-lg font-semibold">Growth Plan</div>
            <div className="text-xs text-muted-foreground">₹8,999/month • Billed monthly • Active</div>
          </div>
          <StatusBadge status="active" />
        </div>
      </DashCard>

      {/* Usage */}
      <DashCard className="p-6">
        <SectionTitle title="Usage" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Students", value: "482 / 1,000", pct: 48 },
            { label: "Teachers", value: "28 / 10", pct: 280 },
            { label: "AI Attendance", value: "184K faces", pct: 60 },
            { label: "Storage", value: "12 GB / 50 GB", pct: 24 },
          ].map((u) => (
            <div key={u.label} className="rounded-xl border border-border bg-background/40 p-3">
              <div className="text-xs text-muted-foreground">{u.label}</div>
              <div className="text-sm font-semibold">{u.value}</div>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-muted">
                <div className={cn("h-full rounded-full", u.pct > 100 ? "bg-rose-500" : "bg-primary")} style={{ width: `${Math.min(100, u.pct)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </DashCard>

      {/* Upgrade */}
      <DashCard className="p-6">
        <SectionTitle title="Upgrade Plan" />
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { name: "Starter", price: "₹2,999/mo", features: "100 students, manual attendance" },
            { name: "Growth", price: "₹8,999/mo", features: "1,000 students, AI attendance (Current)", current: true },
            { name: "Scale", price: "₹24,999/mo", features: "5,000 students, multi-branch, API" },
          ].map((p) => (
            <div key={p.name} className={cn("rounded-xl border p-4", p.current ? "border-primary bg-primary/5" : "border-border bg-background/40")}>
              <div className="text-sm font-semibold">{p.name}</div>
              <div className="text-xs text-muted-foreground">{p.price}</div>
              <div className="mt-1 text-[11px] text-muted-foreground">{p.features}</div>
              {p.current ? (
                <div className="mt-2 text-center text-xs font-medium text-primary">Current Plan</div>
              ) : (
                <Button size="sm" variant="outline" className="mt-2 w-full" onClick={() => toast.success(`Upgrade to ${p.name} initiated — redirecting to Razorpay...`)}>
                  Upgrade
                </Button>
              )}
            </div>
          ))}
        </div>
      </DashCard>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Settings — institute-specific fields
// ─────────────────────────────────────────────────────────────
function SettingsPage() {
  const [showEdit, setShowEdit] = useState(false);
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" subtitle="Manage your institute profile, branding, and preferences." action={<Button size="sm" onClick={() => setShowEdit(true)}><SettingsIcon className="h-4 w-4" />Edit Institute</Button>} />

      {/* Institute-specific settings */}
      <DashCard className="p-6">
        <SectionTitle title="Institute Profile" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Institute Name</label>
            <div className="mt-1 rounded-lg border border-border bg-background/40 px-3 py-2 text-sm">Sunrise Academy</div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Attendance Threshold</label>
            <div className="mt-1 rounded-lg border border-border bg-background/40 px-3 py-2 text-sm">75%</div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Academic Year</label>
            <div className="mt-1 rounded-lg border border-border bg-background/40 px-3 py-2 text-sm">2026-27</div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Admin Phone</label>
            <div className="mt-1 rounded-lg border border-border bg-background/40 px-3 py-2 text-sm">+91 98765 43210</div>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <Button size="sm" onClick={() => toast.success("Settings saved successfully!")}>Save settings</Button>
        </div>
      </DashCard>

      {/* Other settings sections */}
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { t: "Academic year", d: "Terms, holidays, exam schedule.", icon: <Calendar className="h-4 w-4" /> },
          { t: "Branding", d: "Logo, colors, parent portal URL.", icon: <SettingsIcon className="h-4 w-4" /> },
          { t: "Notifications", d: "Email & SMS templates, alert rules.", icon: <Bell className="h-4 w-4" /> },
          { t: "Access control", d: "Role permissions, audit log.", icon: <Shield className="h-4 w-4" /> },
        ].map((s, i) => (
          <motion.div key={s.t} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">{s.icon}</div>
            <div className="flex-1">
              <div className="text-sm font-semibold">{s.t}</div>
              <div className="text-xs text-muted-foreground">{s.d}</div>
            </div>
            <button className="text-xs font-medium text-primary hover:underline" onClick={() => toast.info(`Opening ${s.t} settings...`)}>Edit</button>
          </motion.div>
        ))}
      </div>

      {/* Edit Institute Profile Modal */}
      <CreateModal open={showEdit} onClose={() => setShowEdit(false)} title="Edit Institute Profile"
        fields={[
          { key: "name", label: "Institute Name", placeholder: "Sunrise Academy", required: true },
          { key: "attendance_threshold", label: "Attendance Threshold (%)", placeholder: "75" },
          { key: "academic_year", label: "Academic Year", placeholder: "2026-27" },
          { key: "admin_phone", label: "Admin Phone", placeholder: "+91 98765 43210" },
          { key: "admin_email", label: "Admin Email", type: "email", placeholder: "admin@sunrise.edu" },
        ]}
        onSubmit={(data) => toast.success(`Institute profile updated — ${data.name || "Sunrise Academy"}`)}
      />
      <SessionsCard />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// QR Placeholder — visual QR pattern derived from code string
// (deterministic — no Math.random to avoid hydration mismatch)
// ─────────────────────────────────────────────────────────────
function QRPlaceholder({ code }: { code: string }) {
  // Hash the code into a deterministic 21x21 pattern
  const cells: boolean[] = [];
  let hash = 0;
  for (let i = 0; i < code.length; i++) {
    hash = ((hash << 5) - hash + code.charCodeAt(i)) | 0;
  }
  for (let i = 0; i < 441; i++) {
    hash = (hash * 1103515245 + 12345) & 0x7fffffff;
    cells.push((hash >> 16) % 2 === 0);
  }

  return (
    <div className="grid grid-cols-[repeat(21,1fr)] gap-0" style={{ width: 180, height: 180 }}>
      {cells.map((on, i) => (
        <div key={i} className={on ? "bg-black" : "bg-white"} />
      ))}
    </div>
  );
}
