"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail, MessageSquare, Smartphone, Bell, Send, Plus, Clock,
  CheckCircle2, XCircle, AlertCircle, NotebookPen, CalendarDays,
  Megaphone, Sparkles, TrendingUp, Award, Users, BookOpen, Cpu,
  Shield, Monitor, Smartphone as Phone, MapPin, LogOut, Zap,
  Brain, Target, Lightbulb, ArrowUpRight, Download, Share2,
  ClipboardCheck, Receipt, GraduationCap,
} from "lucide-react";
import { PageHeader, DashCard, SectionTitle } from "./DashParts";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useAppStore } from "@/lib/store";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// ═════════════════════════════════════════════════════════════
// NOTIFICATIONS CENTER (shared by founder/admin/teacher)
// ═════════════════════════════════════════════════════════════
const notifChannels = [
  { id: "email", label: "Email", icon: <Mail className="h-4 w-4" />, desc: "Daily summary + critical alerts", color: "bg-sky-500/10 text-sky-600" },
  { id: "sms", label: "SMS", icon: <MessageSquare className="h-4 w-4" />, desc: "Urgent alerts only (charged)", color: "bg-amber-500/10 text-amber-600" },
  { id: "whatsapp", label: "WhatsApp", icon: <Smartphone className="h-4 w-4" />, desc: "Free, instant, parent-preferred", color: "bg-emerald-500/10 text-emerald-600" },
  { id: "push", label: "Push", icon: <Bell className="h-4 w-4" />, desc: "Browser & mobile app push", color: "bg-purple-500/10 text-purple-600" },
];

const notifEvents = [
  { id: "absence", label: "Student absence", desc: "Triggered when a student is marked absent", channels: { email: true, sms: true, whatsapp: true, push: true } },
  { id: "low-att", label: "Low attendance (<75%)", desc: "Weekly digest of students dropping below 75%", channels: { email: true, sms: false, whatsapp: true, push: false } },
  { id: "holiday", label: "Holiday reminder", desc: "1 day before institute holidays", channels: { email: true, sms: false, whatsapp: true, push: true } },
  { id: "exam", label: "Exam schedule", desc: "When exam timetables are published", channels: { email: true, sms: true, whatsapp: true, push: true } },
  { id: "fees", label: "Fee due reminder", desc: "3 days before fee due date", channels: { email: true, sms: true, whatsapp: true, push: false } },
  { id: "payment", label: "Payment failed", desc: "When subscription auto-retry fails", channels: { email: true, sms: true, whatsapp: false, push: true } },
];

export function NotificationsPage({ roleLabel = "admin" }: { roleLabel?: string }) {
  const [channels, setChannels] = useState<Record<string, boolean>>({
    email: true, sms: false, whatsapp: true, push: true,
  });
  const [events, setEvents] = useState(notifEvents);

  const toggleChannel = (id: string) => {
    setChannels((c) => ({ ...c, [id]: !c[id] }));
    toast.success(`${notifChannels.find((c) => c.id === id)?.label} ${!channels[id] ? "enabled" : "disabled"}`);
  };

  const toggleEventChannel = (eventId: string, channelId: string) => {
    setEvents((prev) => prev.map((e) =>
      e.id === eventId
        ? { ...e, channels: { ...e.channels, [channelId]: !e.channels[channelId as keyof typeof e.channels] } }
        : e
    ));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        subtitle="Configure which alerts you receive, on which channels, and when."
        action={<Button size="sm"><Plus className="h-4 w-4" />New template</Button>}
      />

      {/* Channel toggles */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {notifChannels.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft"
          >
            <div className="flex items-start justify-between">
              <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", c.color)}>
                {c.icon}
              </div>
              <Switch checked={channels[c.id]} onCheckedChange={() => toggleChannel(c.id)} aria-label={`Toggle ${c.label}`} />
            </div>
            <div className="mt-3 text-sm font-semibold">{c.label}</div>
            <div className="text-xs text-muted-foreground">{c.desc}</div>
          </motion.div>
        ))}
      </div>

      {/* Per-event matrix */}
      <DashCard className="overflow-hidden">
        <div className="border-b border-border p-6 pb-4">
          <SectionTitle title="Alert rules" action={<span className="text-xs text-muted-foreground">{events.length} events</span>} />
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs text-muted-foreground">
              <tr>
                <th className="px-6 py-3 text-left font-medium">Event</th>
                <th className="px-6 py-3 text-center font-medium">Email</th>
                <th className="px-6 py-3 text-center font-medium">SMS</th>
                <th className="px-6 py-3 text-center font-medium">WhatsApp</th>
                <th className="px-6 py-3 text-center font-medium">Push</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {events.map((e) => (
                <tr key={e.id} className="hover:bg-muted/30">
                  <td className="px-6 py-3">
                    <div className="font-medium">{e.label}</div>
                    <div className="text-[11px] text-muted-foreground">{e.desc}</div>
                  </td>
                  {(["email", "sms", "whatsapp", "push"] as const).map((ch) => (
                    <td key={ch} className="px-6 py-3 text-center">
                      <button
                        onClick={() => toggleEventChannel(e.id, ch)}
                        disabled={!channels[ch]}
                        className={cn(
                          "inline-flex h-6 w-10 items-center rounded-full transition-all",
                          e.channels[ch] && channels[ch]
                            ? "bg-primary"
                            : "bg-muted",
                          !channels[ch] && "opacity-40 cursor-not-allowed"
                        )}
                      >
                        <span
                          className={cn(
                            "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                            e.channels[ch] ? "translate-x-5" : "translate-x-1"
                          )}
                        />
                      </button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashCard>

      {/* Recent sent */}
      <DashCard className="p-6">
        <SectionTitle title="Recently sent" action={<button className="text-xs text-primary hover:underline">View log</button>} />
        <ul className="space-y-2">
          {[
            { ch: "whatsapp", to: "Parent of Aarav Mehta", msg: "Aarav was marked absent from Mathematics today at 08:35", time: "8 min ago", status: "delivered" },
            { ch: "email", to: "founder@snapclass.ai", msg: "Weekly digest: 142 active institutes, ₹4.82L MRR", time: "2 hours ago", status: "delivered" },
            { ch: "sms", to: "+91 98765 43210", msg: "Fee of ₹12,000 due in 3 days for Sunrise Academy", time: "5 hours ago", status: "delivered" },
            { ch: "push", to: "Dr. Anil Sharma", msg: "Pending: Mark attendance for 12-A Statistics", time: "1 day ago", status: "delivered" },
          ].map((n, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 rounded-lg border border-border bg-background/40 p-3"
            >
              <div className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                n.ch === "whatsapp" && "bg-emerald-500/10 text-emerald-600",
                n.ch === "email" && "bg-sky-500/10 text-sky-600",
                n.ch === "sms" && "bg-amber-500/10 text-amber-600",
                n.ch === "push" && "bg-purple-500/10 text-purple-600",
              )}>
                {n.ch === "whatsapp" && <Smartphone className="h-3.5 w-3.5" />}
                {n.ch === "email" && <Mail className="h-3.5 w-3.5" />}
                {n.ch === "sms" && <MessageSquare className="h-3.5 w-3.5" />}
                {n.ch === "push" && <Bell className="h-3.5 w-3.5" />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium">{n.to}</div>
                <div className="truncate text-xs text-muted-foreground">{n.msg}</div>
              </div>
              <div className="shrink-0 text-right">
                <div className="text-[11px] text-muted-foreground">{n.time}</div>
                <div className="inline-flex items-center gap-1 text-[10px] text-emerald-600">
                  <CheckCircle2 className="h-3 w-3" /> Delivered
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </DashCard>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// HOMEWORK (shared by teacher/student/parent)
// ═════════════════════════════════════════════════════════════
const homeworkItems = [
  { id: "h1", subject: "Mathematics", class: "12-A", title: "Integration — Practice Set 7", due: "Tomorrow, 11:59 PM", status: "pending", submissions: 28, total: 42 },
  { id: "h2", subject: "Physics", class: "12-A", title: "Numerical on Newton's Laws", due: "Jun 28, 11:59 PM", status: "pending", submissions: 12, total: 42 },
  { id: "h3", subject: "Mathematics", class: "12-B", title: "Trigonometry Revision", due: "Yesterday, 11:59 PM", status: "overdue", submissions: 32, total: 38 },
  { id: "h4", subject: "Statistics", class: "12-A", title: "Probability distributions", due: "Jun 30, 11:59 PM", status: "pending", submissions: 5, total: 42 },
  { id: "h5", subject: "Mathematics", class: "11-A", title: "Quadratic equations", due: "Jun 20", status: "graded", submissions: 44, total: 44 },
];

export function HomeworkPage({ viewer = "teacher" }: { viewer?: "teacher" | "student" | "parent" }) {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Homework"
        subtitle={viewer === "teacher" ? "Assign, track, and grade homework across your classes." : viewer === "student" ? "Your pending and submitted homework." : "Your child's homework status."}
        action={viewer === "teacher" && <Button size="sm"><Plus className="h-4 w-4" />Assign homework</Button>}
      />

      <div className="grid gap-4 md:grid-cols-2">
        {homeworkItems.map((h, i) => (
          <motion.div
            key={h.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-lift"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <NotebookPen className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold">{h.title}</div>
                  <div className="text-xs text-muted-foreground">{h.subject} • Class {h.class}</div>
                </div>
              </div>
              <StatusPill status={h.status} />
            </div>

            <div className="mt-4 flex items-center justify-between text-xs">
              <span className={cn(
                "inline-flex items-center gap-1.5",
                h.status === "overdue" ? "text-rose-600" : "text-muted-foreground"
              )}>
                <Clock className="h-3 w-3" /> Due {h.due}
              </span>
              {viewer === "teacher" && (
                <span className="text-muted-foreground">
                  {h.submissions}/{h.total} submitted
                </span>
              )}
            </div>

            {viewer === "teacher" && (
              <div className="mt-2">
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(h.submissions / h.total) * 100}%` }}
                    transition={{ delay: i * 0.05 + 0.2, duration: 0.6 }}
                    className={cn(
                      "h-full rounded-full",
                      h.status === "overdue" ? "bg-rose-500" : "bg-emerald-500"
                    )}
                  />
                </div>
              </div>
            )}

            <div className="mt-4 flex gap-2 border-t border-border pt-3">
              {viewer === "teacher" && h.status === "pending" && (
                <Button size="sm" variant="outline" className="flex-1">Grade submissions</Button>
              )}
              {viewer === "teacher" && h.status === "overdue" && (
                <Button size="sm" variant="outline" className="flex-1">Send reminder</Button>
              )}
              {viewer === "teacher" && h.status === "graded" && (
                <Button size="sm" variant="outline" className="flex-1">View grades</Button>
              )}
              {viewer === "student" && h.status === "pending" && (
                <Button size="sm" className="flex-1">Submit homework</Button>
              )}
              {viewer === "parent" && (
                <Button size="sm" variant="outline" className="flex-1" onClick={() => toast.info("Opening detailed view...")}>View details</Button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const map: Record<string, { label: string; cls: string }> = {
    pending: { label: "Pending", cls: "bg-amber-500/10 text-amber-700 dark:text-amber-400" },
    overdue: { label: "Overdue", cls: "bg-rose-500/10 text-rose-700 dark:text-rose-400" },
    graded: { label: "Graded", cls: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" },
    submitted: { label: "Submitted", cls: "bg-sky-500/10 text-sky-700 dark:text-sky-400" },
  };
  const s = map[status] ?? map.pending;
  return (
    <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium", s.cls)}>
      {s.label}
    </span>
  );
}

// ═════════════════════════════════════════════════════════════
// TIMETABLE (student)
// ═════════════════════════════════════════════════════════════
const timetable = [
  { day: "Monday", slots: [
    { time: "08:30 - 09:30", subject: "Mathematics", teacher: "Dr. Anil Sharma", room: "204", color: "oklch(0.55 0.22 277)" },
    { time: "09:45 - 10:45", subject: "Chemistry", teacher: "Dr. Rajesh Patel", room: "Lab 1", color: "oklch(0.75 0.16 75)" },
    { time: "11:15 - 12:15", subject: "Biology", teacher: "Mr. Karan Verma", room: "Lab 2", color: "oklch(0.55 0.13 230)" },
    { time: "14:00 - 15:00", subject: "English", teacher: "Ms. Meera Rao", room: "108", color: "oklch(0.58 0.21 25)" },
  ]},
  { day: "Tuesday", slots: [
    { time: "08:30 - 09:30", subject: "Physics", teacher: "Prof. Priya Gupta", room: "204", color: "oklch(0.60 0.24 296)" },
    { time: "09:45 - 10:45", subject: "Mathematics", teacher: "Dr. Anil Sharma", room: "204", color: "oklch(0.55 0.22 277)" },
    { time: "11:15 - 12:15", subject: "Computer Science", teacher: "Ms. Sara Khan", room: "Lab 3", color: "oklch(0.55 0.22 277)" },
  ]},
  { day: "Wednesday", slots: [
    { time: "08:30 - 09:30", subject: "Mathematics", teacher: "Dr. Anil Sharma", room: "204", color: "oklch(0.55 0.22 277)" },
    { time: "09:45 - 10:45", subject: "Chemistry", teacher: "Dr. Rajesh Patel", room: "Lab 1", color: "oklch(0.75 0.16 75)" },
    { time: "11:15 - 12:15", subject: "Statistics", teacher: "Dr. Anil Sharma", room: "211", color: "oklch(0.55 0.22 277)" },
    { time: "14:00 - 15:00", subject: "Physical Education", teacher: "Mr. Rohit Das", room: "Field", color: "oklch(0.60 0.24 296)" },
  ]},
  { day: "Thursday", slots: [
    { time: "08:30 - 09:30", subject: "Physics", teacher: "Prof. Priya Gupta", room: "204", color: "oklch(0.60 0.24 296)" },
    { time: "09:45 - 10:45", subject: "English", teacher: "Ms. Meera Rao", room: "108", color: "oklch(0.58 0.21 25)" },
  ]},
  { day: "Friday", slots: [
    { time: "08:30 - 09:30", subject: "Mathematics", teacher: "Dr. Anil Sharma", room: "204", color: "oklch(0.55 0.22 277)" },
    { time: "09:45 - 10:45", subject: "Biology", teacher: "Mr. Karan Verma", room: "Lab 2", color: "oklch(0.55 0.13 230)" },
    { time: "11:15 - 12:15", subject: "Computer Science", teacher: "Ms. Sara Khan", room: "Lab 3", color: "oklch(0.55 0.22 277)" },
    { time: "14:00 - 15:00", subject: "Mathematics", teacher: "Dr. Anil Sharma", room: "204", color: "oklch(0.55 0.22 277)" },
  ]},
];

export function TimetablePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Timetable"
        subtitle="Class 12-A • Weekly schedule"
        action={<Button size="sm" variant="outline"><Download className="h-4 w-4" />Export PDF</Button>}
      />

      <div className="grid gap-4 lg:grid-cols-5">
        {timetable.map((day, i) => (
          <motion.div
            key={day.day}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-4 shadow-soft"
          >
            <h3 className="mb-3 text-sm font-semibold">{day.day}</h3>
            <ul className="space-y-2">
              {day.slots.map((s, j) => (
                <li
                  key={j}
                  className="rounded-lg border-l-2 bg-background/40 p-2.5"
                  style={{ borderLeftColor: s.color }}
                >
                  <div className="text-[11px] font-medium text-muted-foreground">{s.time}</div>
                  <div className="text-xs font-semibold" style={{ color: s.color }}>{s.subject}</div>
                  <div className="text-[10px] text-muted-foreground">{s.teacher} • {s.room}</div>
                </li>
              ))}
              {day.slots.length === 0 && (
                <li className="rounded-lg border border-dashed border-border p-3 text-center text-[11px] text-muted-foreground">
                  No classes
                </li>
              )}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// NOTICES (student/parent)
// ═════════════════════════════════════════════════════════════
const notices = [
  { id: "n1", title: "Unit Test 3 schedule released", body: "Unit Test 3 will commence from July 8. Mathematics on July 8, Physics on July 9, Chemistry on July 10. Report by 8:30 AM sharp.", from: "Dr. Anil Sharma", time: "2 hours ago", priority: "high", tag: "Exam" },
  { id: "n2", title: "Holiday on July 4 — Guru Purnima", body: "Institute will remain closed on July 4 (Friday) for Guru Purnima. Classes resume July 7 (Monday).", from: "Admin Office", time: "1 day ago", priority: "high", tag: "Holiday" },
  { id: "n3", title: "PTM scheduled for July 15", body: "Parent-Teacher Meeting for Class 12 will be held on July 15, 10 AM — 1 PM. Parents are requested to be present.", from: "Principal's Office", time: "2 days ago", priority: "medium", tag: "PTM" },
  { id: "n4", title: "Library books due", body: "All library books borrowed in June must be returned by June 30. Fine of ₹5/day applies after due date.", from: "Library", time: "3 days ago", priority: "low", tag: "Library" },
  { id: "n5", title: "AI Attendance enabled for Class 12-A", body: "Your class is now AI-enabled. Please complete Face ID enrollment if not done already.", from: "Admin Office", time: "5 days ago", priority: "medium", tag: "AI" },
];

export function NoticesPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Teacher Notices" subtitle="Announcements from your teachers and admin office." />

      <div className="space-y-3">
        {notices.map((n, i) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-lift"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                  n.priority === "high" ? "bg-rose-500/10 text-rose-600"
                  : n.priority === "medium" ? "bg-amber-500/10 text-amber-600"
                  : "bg-sky-500/10 text-sky-600"
                )}>
                  <Megaphone className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold">{n.title}</h3>
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">{n.tag}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{n.body}</p>
                  <div className="mt-2 flex items-center gap-2 text-[11px] text-muted-foreground">
                    <span className="font-medium text-foreground/80">From {n.from}</span>
                    <span>•</span>
                    <span>{n.time}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// AI INSIGHTS (student)
// ═════════════════════════════════════════════════════════════
export function AIInsightsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Insights"
        subtitle="Personalized analysis of your performance, with smart recommendations."
        action={<Button size="sm" variant="outline"><Sparkles className="h-4 w-4" />Refresh insights</Button>}
      />

      {/* Top AI cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { icon: <TrendingUp className="h-5 w-5" />, title: "Performance trend", insight: "+3.4pp this month", desc: "You're improving steadily. Mathematics is your strongest subject.", color: "bg-emerald-500/10 text-emerald-600" },
          { icon: <Target className="h-5 w-5" />, title: "At-risk subject", insight: "Chemistry", desc: "Your attendance dropped to 88% — focus on lab sessions this week.", color: "bg-rose-500/10 text-rose-600" },
          { icon: <Award className="h-5 w-5" />, title: "Top performer", insight: "Rank 4 in 12-A", desc: "Up from rank 7 last term. Top 3 within reach with consistent study.", color: "bg-amber-500/10 text-amber-600" },
        ].map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft"
          >
            <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", c.color)}>{c.icon}</div>
            <div className="mt-3 text-xs text-muted-foreground">{c.title}</div>
            <div className="text-lg font-semibold">{c.insight}</div>
            <div className="mt-1 text-xs text-muted-foreground">{c.desc}</div>
          </motion.div>
        ))}
      </div>

      {/* AI predictions */}
      <DashCard className="p-6">
        <SectionTitle title="AI predictions" action={<span className="text-xs text-muted-foreground">Updated 2 hours ago</span>} />
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { label: "Predicted final score", value: "89%", confidence: 87, trend: "up" },
            { label: "Attendance by year-end", value: "94%", confidence: 92, trend: "up" },
            { label: "Risk of falling below 75%", value: "Low (8%)", confidence: 89, trend: "down" },
            { label: "Subject to focus on", value: "Chemistry", confidence: 78, trend: "neutral" },
          ].map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-border bg-background/40 p-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs text-muted-foreground">{p.label}</div>
                  <div className="text-base font-semibold">{p.value}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-muted-foreground">Confidence</div>
                  <div className="text-xs font-medium">{p.confidence}%</div>
                </div>
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-muted">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${p.confidence}%` }}
                  transition={{ delay: i * 0.05 + 0.3, duration: 0.6 }}
                  className={cn(
                    "h-full rounded-full",
                    p.trend === "up" ? "bg-emerald-500"
                    : p.trend === "down" ? "bg-rose-500"
                    : "bg-sky-500"
                  )}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </DashCard>

      {/* Recommendations */}
      <DashCard className="p-6">
        <SectionTitle title="Smart recommendations" />
        <ul className="space-y-2.5">
          {[
            { icon: <Lightbulb className="h-4 w-4" />, rec: "Attend Chemistry lab sessions this week — your lab attendance is 71%, below the 80% threshold for practical exams.", priority: "high" },
            { icon: <Brain className="h-4 w-4" />, rec: "Continue your Mathematics streak — 96% attendance is paying off with 92% performance. Push for 95%+.", priority: "medium" },
            { icon: <Zap className="h-4 w-4" />, rec: "Submit Physics homework 1 day early — your average submission time is 11:42 PM, near the deadline.", priority: "low" },
            { icon: <Users className="h-4 w-4" />, rec: "Form a study group for Statistics — students who do score 6% higher on average.", priority: "low" },
          ].map((r, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 rounded-xl border border-border bg-background/40 p-3"
            >
              <div className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                r.priority === "high" ? "bg-rose-500/10 text-rose-600"
                : r.priority === "medium" ? "bg-amber-500/10 text-amber-600"
                : "bg-sky-500/10 text-sky-600"
              )}>
                {r.icon}
              </div>
              <p className="text-sm text-foreground/90">{r.rec}</p>
            </motion.li>
          ))}
        </ul>
      </DashCard>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// PAYMENTS (founder)
// ═════════════════════════════════════════════════════════════
export function PaymentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Payments"
        subtitle="Razorpay transactions, refunds, and payout schedule."
        action={<Button size="sm" variant="outline"><Download className="h-4 w-4" />Export</Button>}
      />

      {/* Top metrics */}
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Collected (MTD)", value: "₹4.82L", delta: "+12.4%", color: "text-emerald-600" },
          { label: "Pending", value: "₹38K", delta: "-2 institutes", color: "text-amber-600" },
          { label: "Refunded", value: "₹12K", delta: "2 refunds", color: "text-rose-600" },
          { label: "Next payout", value: "₹4.42L", delta: "in 3 days", color: "text-sky-600" },
        ].map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft"
          >
            <div className="text-xs text-muted-foreground">{m.label}</div>
            <div className="mt-1 text-2xl font-semibold tabular-nums">{m.value}</div>
            <div className={cn("text-xs font-medium", m.color)}>{m.delta}</div>
          </motion.div>
        ))}
      </div>

      {/* Transactions table */}
      <DashCard className="overflow-hidden">
        <div className="border-b border-border p-6 pb-4">
          <SectionTitle title="Recent transactions" action={<button className="text-xs text-primary hover:underline">View all</button>} />
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs text-muted-foreground">
              <tr>
                <th className="px-6 py-3 text-left font-medium">Institute</th>
                <th className="px-6 py-3 text-left font-medium">Date</th>
                <th className="px-6 py-3 text-left font-medium">Method</th>
                <th className="px-6 py-3 text-right font-medium">Amount</th>
                <th className="px-6 py-3 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { inst: "Pinnacle Public School", date: "Jun 25, 2026", method: "UPI", amount: 96000, status: "captured" },
                { inst: "Sunrise Academy", date: "Jun 24, 2026", method: "Card", amount: 12000, status: "captured" },
                { inst: "Bright Coaching", date: "Jun 23, 2026", method: "Netbanking", amount: 38000, status: "captured" },
                { inst: "Apex Academy", date: "Jun 22, 2026", method: "UPI", amount: 22000, status: "failed" },
                { inst: "Modern High School", date: "Jun 21, 2026", method: "Card", amount: 14500, status: "captured" },
                { inst: "Vidya Mandir", date: "Jun 20, 2026", method: "UPI", amount: 9500, status: "refunded" },
              ].map((t, i) => (
                <tr key={i} className="hover:bg-muted/30">
                  <td className="px-6 py-3 font-medium">{t.inst}</td>
                  <td className="px-6 py-3 text-muted-foreground">{t.date}</td>
                  <td className="px-6 py-3"><span className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium">{t.method}</span></td>
                  <td className="px-6 py-3 text-right font-semibold tabular-nums">₹{t.amount.toLocaleString("en-IN")}</td>
                  <td className="px-6 py-3">
                    <span className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                      t.status === "captured" && "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
                      t.status === "failed" && "bg-rose-500/10 text-rose-700 dark:text-rose-400",
                      t.status === "refunded" && "bg-amber-500/10 text-amber-700 dark:text-amber-400",
                    )}>
                      {t.status === "captured" && <CheckCircle2 className="h-3 w-3" />}
                      {t.status === "failed" && <XCircle className="h-3 w-3" />}
                      {t.status === "refunded" && <AlertCircle className="h-3 w-3" />}
                      {t.status.charAt(0).toUpperCase() + t.status.slice(1)}
                    </span>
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

// ═════════════════════════════════════════════════════════════
// AI USAGE (founder)
// ═════════════════════════════════════════════════════════════
export function AIUsagePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Usage"
        subtitle="Face recognition calls, accuracy, latency, and per-institute breakdown."
        action={<Button size="sm" variant="outline"><Download className="h-4 w-4" />Export</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Faces processed (MTD)", value: "184.2K", delta: "+22%", icon: <Cpu className="h-4 w-4" /> },
          { label: "Avg accuracy", value: "99.2%", delta: "+0.3pp", icon: <Target className="h-4 w-4" /> },
          { label: "Avg latency", value: "0.8s", delta: "-0.1s", icon: <Zap className="h-4 w-4" /> },
          { label: "Cost (MTD)", value: "₹14,200", delta: "+8%", icon: <TrendingUp className="h-4 w-4" /> },
        ].map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">{m.icon}</div>
              <span className="text-xs font-medium text-emerald-600">{m.delta}</span>
            </div>
            <div className="mt-3 text-2xl font-semibold tabular-nums">{m.value}</div>
            <div className="text-xs text-muted-foreground">{m.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Per-institute breakdown */}
      <DashCard className="overflow-hidden">
        <div className="border-b border-border p-6 pb-4">
          <SectionTitle title="Top institutes by AI usage" />
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs text-muted-foreground">
              <tr>
                <th className="px-6 py-3 text-left font-medium">Institute</th>
                <th className="px-6 py-3 text-right font-medium">Faces (MTD)</th>
                <th className="px-6 py-3 text-right font-medium">Accuracy</th>
                <th className="px-6 py-3 text-right font-medium">Avg latency</th>
                <th className="px-6 py-3 text-right font-medium">Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { inst: "Pinnacle Public School", faces: 58000, acc: 99.4, lat: "0.7s", cost: 4200 },
                { inst: "Bright Coaching Classes", faces: 42000, acc: 99.1, lat: "0.8s", cost: 3100 },
                { inst: "Modern High School", faces: 28000, acc: 99.3, lat: "0.7s", cost: 2100 },
                { inst: "Sunrise Academy", faces: 18500, acc: 98.8, lat: "0.9s", cost: 1400 },
                { inst: "Apex Academy", faces: 12000, acc: 99.0, lat: "0.8s", cost: 900 },
              ].map((r, i) => (
                <tr key={i} className="hover:bg-muted/30">
                  <td className="px-6 py-3 font-medium">{r.inst}</td>
                  <td className="px-6 py-3 text-right tabular-nums">{r.faces.toLocaleString("en-IN")}</td>
                  <td className="px-6 py-3 text-right tabular-nums">{r.acc}%</td>
                  <td className="px-6 py-3 text-right tabular-nums">{r.lat}</td>
                  <td className="px-6 py-3 text-right font-semibold tabular-nums">₹{r.cost.toLocaleString("en-IN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashCard>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// SESSIONS / LOGOUT EVERYWHERE (in settings)
// ═════════════════════════════════════════════════════════════
export function SessionsCard() {
  const sessions = useAppStore((s) => s.sessions);
  const revokeSession = useAppStore((s) => s.revokeSession);
  const revokeAllSessions = useAppStore((s) => s.revokeAllSessions);
  const { signOutEverywhere } = useAuth();

  const handleLogoutEverywhere = async () => {
    await signOutEverywhere();
    toast.success("Signed out of all other devices");
  };

  return (
    <DashCard className="p-6">
      <SectionTitle
        title="Active sessions"
        action={
          <Button size="sm" variant="outline" onClick={handleLogoutEverywhere}>
            <LogOut className="h-4 w-4" /> Logout everywhere
          </Button>
        }
      />
      <ul className="space-y-2">
        {sessions.map((s) => (
          <li key={s.id} className="flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
              {s.device.toLowerCase().includes("iphone") || s.device.toLowerCase().includes("android") ? <Phone className="h-4 w-4" /> : <Monitor className="h-4 w-4" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium">{s.device}</div>
              <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                <MapPin className="h-3 w-3" /> {s.location}
                <span>•</span>
                <span>{s.lastActive}</span>
              </div>
            </div>
            {s.current ? (
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 pulse-dot" />
                This device
              </span>
            ) : (
              <Button size="sm" variant="ghost" onClick={() => { revokeSession(s.id); toast.success("Session revoked"); }}>
                Revoke
              </Button>
            )}
          </li>
        ))}
      </ul>
    </DashCard>
  );
}

// ═════════════════════════════════════════════════════════════
// FEES (parent)
// ═════════════════════════════════════════════════════════════
export function FeesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Fees"
        subtitle="Fee status for Aarav Mehta — Class 12-A"
        action={<Button size="sm" onClick={() => toast.success("Receipt downloaded!")}><Download className="h-4 w-4" />Download receipt</Button>}
      />

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total annual fee", value: "₹84,000", color: "" },
          { label: "Paid this year", value: "₹63,000", color: "text-emerald-600" },
          { label: "Pending", value: "₹21,000", color: "text-amber-600" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft"
          >
            <div className="text-xs text-muted-foreground">{s.label}</div>
            <div className={cn("mt-1 text-2xl font-semibold tabular-nums", s.color)}>{s.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Pending installments */}
      <DashCard className="p-6">
        <SectionTitle title="Pending installments" />
        <ul className="space-y-2">
          {[
            { term: "Q3 (Oct - Dec 2026)", amount: 21000, due: "Oct 1, 2026", status: "upcoming" },
            { term: "Q4 (Jan - Mar 2027)", amount: 21000, due: "Jan 1, 2027", status: "upcoming" },
          ].map((p, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
                <Clock className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium">{p.term}</div>
                <div className="text-[11px] text-muted-foreground">Due {p.due}</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold tabular-nums">₹{p.amount.toLocaleString("en-IN")}</div>
                <Button size="sm" className="mt-1 h-7" onClick={() => toast.success("Redirecting to Razorpay checkout...")}>Pay now</Button>
              </div>
            </motion.li>
          ))}
        </ul>
      </DashCard>

      {/* History */}
      <DashCard className="overflow-hidden">
        <div className="border-b border-border p-6 pb-4">
          <SectionTitle title="Payment history" />
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs text-muted-foreground">
              <tr>
                <th className="px-6 py-3 text-left font-medium">Receipt</th>
                <th className="px-6 py-3 text-left font-medium">Date</th>
                <th className="px-6 py-3 text-left font-medium">Method</th>
                <th className="px-6 py-3 text-right font-medium">Amount</th>
                <th className="px-6 py-3 text-left font-medium">Status</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { id: "SC-RPT-0042", date: "Jul 1, 2026", method: "UPI", amount: 21000, status: "paid" },
                { id: "SC-RPT-0028", date: "Apr 1, 2026", method: "Card", amount: 21000, status: "paid" },
                { id: "SC-RPT-0015", date: "Jan 1, 2026", method: "Netbanking", amount: 21000, status: "paid" },
              ].map((p, i) => (
                <tr key={i} className="hover:bg-muted/30">
                  <td className="px-6 py-3 font-mono text-xs">{p.id}</td>
                  <td className="px-6 py-3 text-muted-foreground">{p.date}</td>
                  <td className="px-6 py-3"><span className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium">{p.method}</span></td>
                  <td className="px-6 py-3 text-right font-semibold tabular-nums">₹{p.amount.toLocaleString("en-IN")}</td>
                  <td className="px-6 py-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" /> Paid
                    </span>
                  </td>
                  <td className="px-6 py-3 text-right">
                    <Button size="sm" variant="ghost" onClick={() => toast.success(`Receipt ${p.id} downloaded`)}>
                      <Download className="h-3.5 w-3.5" />
                    </Button>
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

// ═════════════════════════════════════════════════════════════
// PARENT DASHBOARD
// ═════════════════════════════════════════════════════════════
export function ParentDashboard() {
  const page = useAppStore((s) => s.dashboardPage) as string;

  switch (page) {
    case "overview": return <ParentOverview />;
    case "attendance": return <ParentAttendance />;
    case "performance": return <ParentPerformance />;
    case "homework": return <HomeworkPage viewer="parent" />;
    case "notices": return <NoticesPage />;
    case "fees": return <FeesPage />;
    case "settings": return <ParentSettings />;
    default: return <ParentOverview />;
  }
}

function ParentOverview() {
  return (
    <div className="space-y-6">
      <PageHeader title="Hi Rahul 👋" subtitle="Here's how Aarav is doing in Class 12-A at Sunrise Academy." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Attendance", value: "92.4%", delta: "+2.1pp", icon: <ClipboardCheck className="h-4 w-4" />, color: "bg-emerald-500/10 text-emerald-600" },
          { label: "Performance", value: "87.5%", delta: "+3.4pp", icon: <Award className="h-4 w-4" />, color: "bg-amber-500/10 text-amber-600" },
          { label: "Class rank", value: "4 / 42", delta: "↑ 3", icon: <TrendingUp className="h-4 w-4" />, color: "bg-sky-500/10 text-sky-600" },
          { label: "Pending homework", value: "2", delta: "Due this week", icon: <NotebookPen className="h-4 w-4" />, color: "bg-purple-500/10 text-purple-600" },
        ].map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft"
          >
            <div className="flex items-center justify-between">
              <div className={cn("flex h-9 w-9 items-center justify-center rounded-lg", m.color)}>{m.icon}</div>
              <span className="text-xs font-medium text-emerald-600">{m.delta}</span>
            </div>
            <div className="mt-3 text-2xl font-semibold tabular-nums">{m.value}</div>
            <div className="text-xs text-muted-foreground">{m.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Quick updates */}
      <div className="grid gap-4 lg:grid-cols-2">
        <DashCard className="p-6">
          <SectionTitle title="Today's update" />
          <ul className="space-y-2">
            {[
              { time: "08:35", event: "Aarav marked present in Mathematics (AI attendance)", type: "present" },
              { time: "09:47", event: "Aarav marked present in Chemistry (AI attendance)", type: "present" },
              { time: "11:18", event: "Aarav marked present in Biology (manual)", type: "present" },
              { time: "14:30", event: "Mathematics homework assigned — due tomorrow", type: "homework" },
            ].map((u, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 rounded-lg border border-border bg-background/40 p-3"
              >
                <div className={cn(
                  "mt-0.5 h-2 w-2 shrink-0 rounded-full",
                  u.type === "present" ? "bg-emerald-500" : "bg-purple-500"
                )} />
                <div className="flex-1">
                  <div className="text-xs text-muted-foreground">{u.time}</div>
                  <div className="text-sm font-medium">{u.event}</div>
                </div>
              </motion.li>
            ))}
          </ul>
        </DashCard>

        <DashCard className="p-6">
          <SectionTitle title="Subjects" action={<button className="text-xs text-primary hover:underline">View all</button>} />
          <ul className="space-y-2">
            {[
              { name: "Mathematics", att: 96, perf: 92, color: "oklch(0.55 0.22 277)" },
              { name: "Physics", att: 94, perf: 89, color: "oklch(0.60 0.24 296)" },
              { name: "Chemistry", att: 88, perf: 84, color: "oklch(0.75 0.16 75)" },
              { name: "English", att: 91, perf: 86, color: "oklch(0.58 0.21 25)" },
              { name: "Biology", att: 95, perf: 91, color: "oklch(0.55 0.13 230)" },
            ].map((s, i) => (
              <li key={i} className="flex items-center gap-3 rounded-lg border border-border bg-background/40 p-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-md text-xs font-bold text-white" style={{ background: s.color }}>
                  {s.name[0]}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{s.name}</div>
                  <div className="text-[11px] text-muted-foreground">Attendance {s.att}% • Performance {s.perf}%</div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-semibold text-emerald-600">{s.att}%</div>
                </div>
              </li>
            ))}
          </ul>
        </DashCard>
      </div>
    </div>
  );
}

function ParentAttendance() {
  return (
    <div className="space-y-6">
      <PageHeader title="Aarav's Attendance" subtitle="Class 12-A • Sunrise Academy • This term" />

      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Overall", value: "92.4%", color: "text-emerald-600" },
          { label: "Present", value: "184/199", color: "" },
          { label: "Late arrivals", value: "8", color: "text-amber-600" },
          { label: "Absences", value: "7", color: "text-rose-600" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft"
          >
            <div className="text-xs text-muted-foreground">{s.label}</div>
            <div className={cn("mt-1 text-2xl font-semibold tabular-nums", s.color)}>{s.value}</div>
          </motion.div>
        ))}
      </div>

      <DashCard className="p-6">
        <SectionTitle title="Recent attendance" />
        <ul className="divide-y divide-border">
          {[
            { date: "Jun 24", subject: "Mathematics", status: "present", time: "08:32" },
            { date: "Jun 24", subject: "Chemistry", status: "present", time: "09:47" },
            { date: "Jun 23", subject: "Physics", status: "absent", time: "09:45" },
            { date: "Jun 22", subject: "Mathematics", status: "present", time: "08:31" },
          ].map((h, i) => (
            <li key={i} className="flex items-center gap-4 px-2 py-3">
              <div className="w-12 text-center text-xs font-medium text-muted-foreground">{h.date}</div>
              <div className="flex-1">
                <div className="text-sm font-medium">{h.subject}</div>
                <div className="text-[11px] text-muted-foreground">{h.time}</div>
              </div>
              <span className={cn(
                "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                h.status === "present" ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                : "bg-rose-500/10 text-rose-700 dark:text-rose-400"
              )}>
                {h.status}
              </span>
            </li>
          ))}
        </ul>
      </DashCard>
    </div>
  );
}

function ParentPerformance() {
  return (
    <div className="space-y-6">
      <PageHeader title="Aarav's Performance" subtitle="Subject-wise scores and term trends" />

      <DashCard className="p-6">
        <SectionTitle title="Subject-wise performance" />
        <div className="space-y-3">
          {[
            { name: "Mathematics", score: 92, color: "oklch(0.55 0.22 277)" },
            { name: "Physics", score: 89, color: "oklch(0.60 0.24 296)" },
            { name: "Chemistry", score: 84, color: "oklch(0.75 0.16 75)" },
            { name: "English", score: 86, color: "oklch(0.58 0.21 25)" },
            { name: "Biology", score: 91, color: "oklch(0.55 0.13 230)" },
            { name: "Computer Science", score: 83, color: "oklch(0.55 0.22 277)" },
          ].map((s, i) => (
            <motion.div
              key={s.name}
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
                    animate={{ width: `${s.score}%` }}
                    transition={{ delay: i * 0.04 + 0.2, duration: 0.6 }}
                    className="h-full rounded-full"
                    style={{ background: s.color }}
                  />
                </div>
              </div>
              <div className="w-12 text-right text-sm font-semibold tabular-nums">{s.score}%</div>
            </motion.div>
          ))}
        </div>
      </DashCard>

      <DashCard className="p-6">
        <SectionTitle title="AI Insights" action={<Sparkles className="h-4 w-4 text-primary" />} />
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { icon: <TrendingUp className="h-4 w-4" />, title: "Improving steadily", desc: "Aarav's overall performance is up 3.4pp this term. Mathematics remains his strongest subject." },
            { icon: <AlertCircle className="h-4 w-4" />, title: "Watch Chemistry", desc: "Attendance dropped to 88% in Chemistry. Consider a tutoring session before Unit Test 3." },
          ].map((c, i) => (
            <div key={i} className="rounded-xl border border-border bg-background/40 p-4">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary">{c.icon}</div>
                <div className="text-sm font-semibold">{c.title}</div>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{c.desc}</p>
            </div>
          ))}
        </div>
      </DashCard>
    </div>
  );
}

function ParentSettings() {
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" subtitle="Manage your parent account, child links, and preferences." />
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { t: "Profile", d: "Name, email, phone, photo.", icon: <Users className="h-4 w-4" /> },
          { t: "Linked children", d: "Aarav Mehta (Class 12-A). Add another child.", icon: <GraduationCap className="h-4 w-4" /> },
          { t: "Notifications", d: "Daily summary, absence alerts, fee reminders.", icon: <Bell className="h-4 w-4" /> },
          { t: "Privacy", d: "Data access, face ID consent, audit log.", icon: <Shield className="h-4 w-4" /> },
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
