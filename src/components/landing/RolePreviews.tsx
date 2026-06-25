"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Crown, Shield, BookOpen, GraduationCap,
  TrendingUp, Users, Building2, DollarSign, CalendarClock,
  ClipboardCheck, Bell, FileText,
} from "lucide-react";
import { SectionHeading } from "@/components/shared";
import { cn } from "@/lib/utils";

type RoleKey = "founder" | "admin" | "teacher" | "student";

const roles: {
  key: RoleKey; label: string; icon: React.ReactNode; tagline: string;
  metrics: { label: string; value: string; trend?: string }[];
  highlights: string[];
}[] = [
  {
    key: "founder",
    label: "Founder",
    icon: <Crown className="h-4 w-4" />,
    tagline: "Run your EdTech empire with real-time numbers",
    metrics: [
      { label: "Total MRR", value: "₹4.82L", trend: "+12.4%" },
      { label: "Institutes", value: "142", trend: "+8.2%" },
      { label: "Active users", value: "18.4K", trend: "+15.7%" },
      { label: "Churn", value: "2.1%", trend: "-0.4pp" },
    ],
    highlights: [
      "Revenue & subscription analytics across all institutes",
      "Access-code generation and institute provisioning",
      "Growth charts, churn alerts, payment-overdue flags",
      "Founder-only reports for board meetings",
    ],
  },
  {
    key: "admin",
    label: "Admin",
    icon: <Shield className="h-4 w-4" />,
    tagline: "Run your institute with one calm dashboard",
    metrics: [
      { label: "Students", value: "482", trend: "+4.2%" },
      { label: "Teachers", value: "28", trend: "0%" },
      { label: "Avg attendance", value: "87.4%", trend: "+2.1pp" },
      { label: "Classes", value: "14", trend: "+2" },
    ],
    highlights: [
      "Teacher & student management with CSV import",
      "Class & subject scheduling with conflict detection",
      "Attendance analytics by class, subject, and date",
      "Reports exportable to PDF, CSV, and parent portal",
    ],
  },
  {
    key: "teacher",
    label: "Teacher",
    icon: <BookOpen className="h-4 w-4" />,
    tagline: "Open phone, mark attendance, done",
    metrics: [
      { label: "Today's classes", value: "4", trend: "0%" },
      { label: "Students today", value: "168", trend: "+3" },
      { label: "Avg attendance", value: "92.3%", trend: "+1.8pp" },
      { label: "Pending tasks", value: "3", trend: "-2" },
    ],
    highlights: [
      "Today's class roster with one-tap attendance",
      "AI face-recognition mode for hands-free marking",
      "Pending tasks: grade, review, follow-up",
      "Per-class performance breakdown",
    ],
  },
  {
    key: "student",
    label: "Student",
    icon: <GraduationCap className="h-4 w-4" />,
    tagline: "Know your attendance before report card day",
    metrics: [
      { label: "Attendance", value: "92.4%", trend: "+2.1pp" },
      { label: "Subjects", value: "6", trend: "0%" },
      { label: "Performance", value: "87.5%", trend: "+3.4pp" },
      { label: "Classes / week", value: "18", trend: "0%" },
    ],
    highlights: [
      "Subject-wise attendance & performance trends",
      "Real-time absence alerts via WebSocket",
      "Face ID enrollment in 30 seconds",
      "Attendance history with AI vs manual badges",
    ],
  },
];

const iconFor: Record<string, React.ReactNode> = {
  "Revenue & subscription analytics across all institutes": <DollarSign className="h-4 w-4" />,
  "Access-code generation and institute provisioning": <Building2 className="h-4 w-4" />,
  "Growth charts, churn alerts, payment-overdue flags": <TrendingUp className="h-4 w-4" />,
  "Founder-only reports for board meetings": <FileText className="h-4 w-4" />,
  "Teacher & student management with CSV import": <Users className="h-4 w-4" />,
  "Class & subject scheduling with conflict detection": <CalendarClock className="h-4 w-4" />,
  "Attendance analytics by class, subject, and date": <ClipboardCheck className="h-4 w-4" />,
  "Reports exportable to PDF, CSV, and parent portal": <FileText className="h-4 w-4" />,
  "Today's class roster with one-tap attendance": <CalendarClock className="h-4 w-4" />,
  "AI face-recognition mode for hands-free marking": <ClipboardCheck className="h-4 w-4" />,
  "Pending tasks: grade, review, follow-up": <Bell className="h-4 w-4" />,
  "Per-class performance breakdown": <TrendingUp className="h-4 w-4" />,
  "Subject-wise attendance & performance trends": <TrendingUp className="h-4 w-4" />,
  "Real-time absence alerts via WebSocket": <Bell className="h-4 w-4" />,
  "Face ID enrollment in 30 seconds": <Users className="h-4 w-4" />,
  "Attendance history with AI vs manual badges": <FileText className="h-4 w-4" />,
};

export function RolePreviews() {
  const [active, setActive] = useState<RoleKey>("founder");
  const current = roles.find((r) => r.key === active)!;

  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Built for every role"
          title="One platform, four premium experiences"
          subtitle="Founders, admins, teachers, and students each get a dashboard designed specifically for their workflow — not a watered-down generic view."
        />

        {/* Role tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {roles.map((r) => (
            <button
              key={r.key}
              onClick={() => setActive(r.key)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all",
                active === r.key
                  ? "border-primary bg-primary text-primary-foreground shadow-glow"
                  : "border-border bg-card text-muted-foreground hover:border-foreground/20 hover:text-foreground"
              )}
            >
              {r.icon}
              {r.label}
            </button>
          ))}
        </div>

        {/* Dashboard preview */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 overflow-hidden rounded-3xl border border-border bg-card shadow-lift"
          >
            {/* Tagline bar */}
            <div className="flex flex-col items-start justify-between gap-3 border-b border-border bg-background/40 px-6 py-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  {current.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold tracking-tight">{current.label} Dashboard</div>
                  <div className="text-xs text-muted-foreground">{current.tagline}</div>
                </div>
              </div>
              <div className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-primary pulse-dot" />
                Live preview
              </div>
            </div>

            <div className="grid gap-0 lg:grid-cols-12">
              {/* Metrics column */}
              <div className="border-b border-border p-6 lg:col-span-5 lg:border-b-0 lg:border-r">
                <div className="grid grid-cols-2 gap-3">
                  {current.metrics.map((m, i) => (
                    <motion.div
                      key={m.label}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.06, duration: 0.4 }}
                      className="rounded-xl border border-border bg-background/60 p-4"
                    >
                      <div className="text-xs text-muted-foreground">{m.label}</div>
                      <div className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
                        {m.value}
                      </div>
                      {m.trend && (
                        <div className={cn(
                          "mt-0.5 text-[11px] font-medium",
                          m.trend.startsWith("-") ? "text-emerald-600" : m.trend === "0%" ? "text-muted-foreground" : "text-emerald-600"
                        )}>
                          {m.trend}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Highlights column */}
              <div className="p-6 lg:col-span-7">
                <div className="grid gap-3 sm:grid-cols-2">
                  {current.highlights.map((h, i) => (
                    <motion.div
                      key={h}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06, duration: 0.4 }}
                      className="flex items-start gap-3 rounded-xl border border-border bg-background/40 p-3.5"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        {iconFor[h]}
                      </div>
                      <p className="text-sm leading-snug text-foreground/90">{h}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
