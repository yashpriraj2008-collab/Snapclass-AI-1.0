"use client";

import { motion } from "framer-motion";
import {
  CalendarClock, BookOpen, Users, ClipboardCheck, FileText,
  Plus, CheckCircle2, Clock, AlertTriangle, ChevronRight,
  Camera, Settings as SettingsIcon, Bell, TrendingUp, Award,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, BarChart, Bar,
} from "recharts";
import { useAppStore } from "@/lib/store";
import {
  teacherMetrics, teacherTodayClasses, teacherPendingTasks,
  teacherClassPerformance, adminStudents,
} from "@/lib/mock-data";
import { MetricCard, StatusBadge, InitialsAvatar, EmptyState } from "@/components/shared";
import { PageHeader, DashCard, SectionTitle, AnimatedRow } from "../shared/DashParts";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { NotificationsPage, HomeworkPage, SessionsCard } from "../shared/ExtraPages";
import { TeacherAttendance } from "./TeacherAttendance";

export function TeacherDashboard() {
  const page = useAppStore((s) => s.dashboardPage) as
    | "overview" | "attendance" | "classes" | "students" | "homework" | "reports" | "notifications" | "settings";

  switch (page) {
    case "overview": return <Overview />;
    case "attendance": return <TeacherAttendance />;
    case "classes": return <ClassesPage />;
    case "students": return <StudentsPage />;
    case "homework": return <HomeworkPage viewer="teacher" />;
    case "reports": return <ReportsPage />;
    case "notifications": return <NotificationsPage roleLabel="teacher" />;
    case "settings": return <SettingsPage />;
    default: return <Overview />;
  }
}

function Overview() {
  const setDashboardPage = useAppStore((s) => s.setDashboardPage);
  return (
    <div className="space-y-6">
      <PageHeader
        title={`Good morning, Dr. Anil 👋`}
        subtitle="Here's your teaching schedule and pending tasks for today."
        action={
          <Button
            variant="gradient"
            size="sm"
            onClick={() => setDashboardPage("attendance")}
          >
            <Camera className="h-4 w-4" />Start AI attendance
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {teacherMetrics.map((m, i) => <MetricCard key={m.label} metric={m} index={i} />)}
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Today's classes */}
        <DashCard className="lg:col-span-7 p-6">
          <SectionTitle title="Today's classes" action={<button className="text-xs text-primary hover:underline" onClick={() => toast.info("Calendar view coming soon")}>View calendar</button>} />
          <ul className="space-y-2">
            {teacherTodayClasses.map((c, i) => (
              <motion.li
                key={c.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3 transition-colors hover:bg-muted/40"
              >
                <div className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                  c.status === "completed" ? "bg-emerald-500/10 text-emerald-600"
                  : c.status === "in_progress" ? "bg-amber-500/10 text-amber-600"
                  : "bg-muted text-muted-foreground"
                )}>
                  <CalendarClock className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{c.subject}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">Class {c.className}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {c.time}
                    <span>•</span>
                    <span>{c.room}</span>
                    <span>•</span>
                    <span>{c.students} students</span>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <StatusBadge status={c.status as "completed" | "in_progress" | "upcoming"} />
                  {c.status !== "upcoming" && (
                    <div className="mt-1 text-[10px] text-muted-foreground">
                      {c.attendanceMarked}/{c.students} marked
                    </div>
                  )}
                </div>
              </motion.li>
            ))}
          </ul>
        </DashCard>

        {/* Pending tasks */}
        <DashCard className="lg:col-span-5 p-6">
          <SectionTitle title="Pending tasks" action={<span className="text-xs text-amber-600 font-medium">{teacherPendingTasks.length} open</span>} />
          <ul className="space-y-2">
            {teacherPendingTasks.map((t, i) => (
              <motion.li
                key={t.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3"
              >
                <div className={cn(
                  "flex h-2 w-2 shrink-0 rounded-full",
                  t.priority === "high" ? "bg-rose-500"
                  : t.priority === "medium" ? "bg-amber-500"
                  : "bg-sky-500"
                )} />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium">{t.title}</div>
                  <div className="text-[11px] text-muted-foreground">Due {t.dueIn}</div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-7 px-2.5 text-xs"
                  onClick={() => {
                    if (t.action === "Mark") setDashboardPage("attendance");
                    else if (t.action === "Grade") setDashboardPage("homework");
                    else if (t.action === "Review") setDashboardPage("reports");
                    else toast.info(`Opening: ${t.title}`);
                  }}
                >
                  {t.action}
                </Button>
              </motion.li>
            ))}
          </ul>
          <Button variant="outline" size="sm" className="mt-3 w-full" onClick={() => setDashboardPage("attendance")}>View all tasks</Button>
        </DashCard>
      </div>

      {/* Class performance */}
      <DashCard className="p-6">
        <SectionTitle title="Your class performance" action={<button className="text-xs text-primary hover:underline" onClick={() => setDashboardPage("reports")}>Detailed view</button>} />
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={teacherClassPerformance}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.005 230)" vertical={false} />
            <XAxis dataKey="class" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
            <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
            <Tooltip contentStyle={{ background: "oklch(1 0 0)", border: "1px solid oklch(0.92 0.005 230)", borderRadius: 12, fontSize: 12 }} />
            <Bar dataKey="top" stackId="a" fill="oklch(0.95 0.02 162)" name="Top" />
            <Bar dataKey="avg" stackId="a" fill="oklch(0.55 0.22 277)" radius={[8, 8, 0, 0]} name="Average" />
          </BarChart>
        </ResponsiveContainer>
      </DashCard>
    </div>
  );
}

function AttendancePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Today's classes" subtitle="Mark attendance for each class with one tap or AI camera." action={<Button size="sm"><Camera className="h-4 w-4" />AI mode</Button>} />

      <div className="grid gap-4 md:grid-cols-2">
        {teacherTodayClasses.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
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
                <Button size="sm" className="mt-3 w-full">Continue marking</Button>
              </div>
            )}
            {c.status === "upcoming" && (
              <Button variant="outline" size="sm" className="mt-3 w-full">Mark attendance</Button>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ClassesPage() {
  const myClasses = [
    { id: "c1", name: "12-A Science", subject: "Mathematics", students: 42, schedule: "Mon, Wed, Fri • 08:30", avg: 94 },
    { id: "c2", name: "12-B Science", subject: "Mathematics", students: 38, schedule: "Tue, Thu • 09:45", avg: 91 },
    { id: "c3", name: "12-A Science", subject: "Statistics", students: 42, schedule: "Mon, Wed • 11:15", avg: 92 },
    { id: "c4", name: "11-A Commerce", subject: "Mathematics", students: 44, schedule: "Tue, Thu, Fri • 14:00", avg: 85 },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="My classes" subtitle="4 classes • 166 students total" />

      <div className="grid gap-4 md:grid-cols-2">
        {myClasses.map((c, i) => (
          <motion.div
            key={c.id + c.subject}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold">{c.name}</div>
                  <div className="text-xs text-muted-foreground">{c.subject}</div>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
              <span><CalendarClock className="mr-1 inline h-3 w-3" />{c.schedule}</span>
              <span><Users className="mr-1 inline h-3 w-3" />{c.students}</span>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
              <span className="text-xs text-muted-foreground">Avg attendance</span>
              <span className="text-sm font-semibold text-emerald-600">{c.avg}%</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function StudentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="My students" subtitle={`${adminStudents.length} students across all your classes`} action={<Button size="sm"><Plus className="h-4 w-4" />Add student</Button>} />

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
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {adminStudents.map((s, i) => (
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
                </AnimatedRow>
              ))}
            </tbody>
          </table>
        </div>
      </DashCard>
    </div>
  );
}

function ReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Reports" subtitle="Class-wise and student-wise reports for your subjects." action={<Button size="sm" onClick={() => toast.info("Report builder opened")}><Plus className="h-4 w-4" />New report</Button>} />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[
          { t: "Class-wise attendance", d: "Daily/weekly/monthly attendance per class.", icon: <ClipboardCheck className="h-4 w-4" />, color: "bg-emerald-500/10 text-emerald-600" },
          { t: "Student performance", d: "Subject-wise scores, trends, and rankings.", icon: <Award className="h-4 w-4" />, color: "bg-amber-500/10 text-amber-600" },
          { t: "At-risk list", d: "Students below 75% — auto-flag for intervention.", icon: <AlertTriangle className="h-4 w-4" />, color: "bg-rose-500/10 text-rose-600" },
          { t: "Monthly summary", d: "Printable monthly attendance sheet for each class.", icon: <FileText className="h-4 w-4" />, color: "bg-sky-500/10 text-sky-600" },
          { t: "Parent updates", d: "Pre-drafted emails for absent/late students.", icon: <Bell className="h-4 w-4" />, color: "bg-purple-500/10 text-purple-600" },
          { t: "Trend analytics", d: "Visualize attendance & performance trends over time.", icon: <TrendingUp className="h-4 w-4" />, color: "bg-zinc-500/10 text-zinc-600" },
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
      <PageHeader title="Settings" subtitle="Manage your teacher profile and preferences." />
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { t: "Profile", d: "Name, email, phone, photo.", icon: <BookOpen className="h-4 w-4" /> },
          { t: "Subjects & classes", d: "Assigned subjects and class schedules.", icon: <BookOpen className="h-4 w-4" /> },
          { t: "Notifications", d: "Class reminders, absence alerts.", icon: <Bell className="h-4 w-4" /> },
          { t: "Privacy", d: "Face ID data, profile visibility.", icon: <SettingsIcon className="h-4 w-4" /> },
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
