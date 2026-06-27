"use client";

import { motion } from "framer-motion";
import {
  Building2, CreditCard, Users, TrendingUp, Crown, Plus, Download,
  ArrowUpRight, ArrowDownRight, AlertTriangle, KeyRound, Copy, CheckCircle2,
  IndianRupee, Activity, FileText, Mail, Settings as SettingsIcon, Bell,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, CartesianGrid, Legend,
} from "recharts";
import { useAppStore } from "@/lib/store";
import { founderMetrics, founderGrowth, subscriptionBreakdown, founderInstitutes, founderActivity, accessCodes } from "@/lib/mock-data";
import { MetricCard, StatusBadge, InitialsAvatar, EmptyState, Sparkline } from "@/components/shared";
import { PageHeader, DashCard, SectionTitle } from "../shared/DashParts";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { NotificationsPage, PaymentsPage, AIUsagePage, SessionsCard } from "../shared/ExtraPages";
import { CreateModal, downloadReport } from "../shared/ActionModals";

export function FounderDashboard() {
  const page = useAppStore((s) => s.dashboardPage) as
    | "overview" | "institutes" | "subscriptions" | "access-codes" | "payments" | "ai-usage" | "reports" | "notifications" | "settings";

  switch (page) {
    case "overview": return <Overview />;
    case "institutes": return <Institutes />;
    case "subscriptions": return <Subscriptions />;
    case "access-codes": return <AccessCodes />;
    case "payments": return <PaymentsPage />;
    case "ai-usage": return <AIUsagePage />;
    case "reports": return <Reports />;
    case "notifications": return <NotificationsPage roleLabel="founder" />;
    case "settings": return <SettingsPage />;
    default: return <Overview />;
  }
}

// ─────────────────────────────────────────────────────────────
// Overview
// ─────────────────────────────────────────────────────────────
function Overview() {
  const [showCreate, setShowCreate] = useState(false);
  return (
    <div className="space-y-6">
      <PageHeader
        title="Founder HQ"
        subtitle="Real-time view of MRR, institutes, users, and growth across all tenants."
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => downloadReport("founder-overview", "csv")}><Download className="h-4 w-4" />Export</Button>
            <Button size="sm" onClick={() => setShowCreate(true)}><Plus className="h-4 w-4" />New institute</Button>
          </div>
        }
      />

      {/* Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {founderMetrics.map((m, i) => (
          <MetricCard key={m.label} metric={m} index={i} />
        ))}
      </div>

      {/* Growth + subscription mix */}
      <div className="grid gap-4 lg:grid-cols-12">
        <DashCard className="lg:col-span-8 p-6">
          <SectionTitle
            title="Revenue & growth"
            action={<div className="flex gap-1.5 text-xs">
              <button className="rounded-md bg-primary/10 px-2 py-1 font-medium text-primary">7M</button>
              <button className="rounded-md px-2 py-1 text-muted-foreground hover:bg-muted">1Y</button>
              <button className="rounded-md px-2 py-1 text-muted-foreground hover:bg-muted">All</button>
            </div>}
          />
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={founderGrowth}>
              <defs>
                <linearGradient id="mrrG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.55 0.22 277)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="oklch(0.55 0.22 277)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="userG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.60 0.24 296)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="oklch(0.60 0.24 296)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.005 230)" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
              <Tooltip
                contentStyle={{
                  background: "oklch(1 0 0)",
                  border: "1px solid oklch(0.92 0.005 230)",
                  borderRadius: 12,
                  fontSize: 12,
                  boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.06)",
                }}
              />
              <Area type="monotone" dataKey="mrr" stroke="oklch(0.55 0.22 277)" strokeWidth={2} fill="url(#mrrG)" name="MRR (₹K)" />
              <Area type="monotone" dataKey="users" stroke="oklch(0.60 0.24 296)" strokeWidth={2} fill="url(#userG)" name="Users" />
            </AreaChart>
          </ResponsiveContainer>
        </DashCard>

        <DashCard className="lg:col-span-4 p-6">
          <SectionTitle title="Subscription mix" />
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={subscriptionBreakdown}
                dataKey="value"
                nameKey="name"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={2}
                strokeWidth={0}
              >
                {subscriptionBreakdown.map((s, i) => (
                  <Cell key={i} fill={s.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "oklch(1 0 0)",
                  border: "1px solid oklch(0.92 0.005 230)",
                  borderRadius: 12,
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {subscriptionBreakdown.map((s) => (
              <div key={s.name} className="flex items-center gap-2 text-xs">
                <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                <span className="text-muted-foreground">{s.name}</span>
                <span className="ml-auto font-semibold tabular-nums">{s.value}</span>
              </div>
            ))}
          </div>
        </DashCard>
      </div>

      {/* Recent activity + alerts */}
      <div className="grid gap-4 lg:grid-cols-12">
        <DashCard className="lg:col-span-8 p-6">
          <SectionTitle title="Recent activity" action={<button className="text-xs text-primary hover:underline" onClick={() => toast.info("Opening full activity log")}>View all</button>} />
          <ul className="space-y-3">
            {founderActivity.map((a, i) => (
              <motion.li
                key={a.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="flex items-start gap-3 rounded-xl border border-border bg-background/40 p-3"
              >
                <div className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                  a.type === "alert" ? "bg-rose-500/10 text-rose-600"
                  : a.type === "subscription" ? "bg-emerald-500/10 text-emerald-600"
                  : a.type === "institute" ? "bg-purple-500/10 text-purple-600"
                  : a.type === "attendance" ? "bg-amber-500/10 text-amber-600"
                  : "bg-sky-500/10 text-sky-600"
                )}>
                  {a.type === "alert" ? <AlertTriangle className="h-4 w-4" />
                  : a.type === "subscription" ? <CreditCard className="h-4 w-4" />
                  : a.type === "institute" ? <Building2 className="h-4 w-4" />
                  : a.type === "attendance" ? <Activity className="h-4 w-4" />
                  : <Users className="h-4 w-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium">{a.title}</div>
                  <div className="text-xs text-muted-foreground">{a.description}</div>
                </div>
                <div className="shrink-0 text-xs text-muted-foreground">{a.time}</div>
              </motion.li>
            ))}
          </ul>
        </DashCard>

        <DashCard className="lg:col-span-4 p-6">
          <SectionTitle title="Health alerts" />
          <div className="space-y-2.5">
            {[
              { label: "Apex Academy payment overdue", level: "high", days: "3 days" },
              { label: "Vidya Mandir — 2 teachers inactive", level: "medium", days: "7 days" },
              { label: "Modern HS storage at 78%", level: "low", days: "—" },
              { label: "Future Institute trial expires", level: "medium", days: "6 days" },
            ].map((alert) => (
              <div key={alert.label} className="flex items-start gap-2.5 rounded-lg border border-border bg-background/40 p-3">
                <div className={cn(
                  "mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full",
                  alert.level === "high" ? "bg-rose-500"
                  : alert.level === "medium" ? "bg-amber-500"
                  : "bg-sky-500"
                )} />
                <div className="flex-1 text-xs">
                  <div className="font-medium text-foreground">{alert.label}</div>
                  <div className="text-muted-foreground">{alert.days}</div>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" className="mt-3 w-full" onClick={() => toast.info("All alerts reviewed — no new alerts")}>View all alerts</Button>
        </DashCard>
      </div>
      <CreateModal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        title="Create New Institute"
        fields={[
          { key: "name", label: "Institute Name", placeholder: "Sunrise Academy", required: true },
          { key: "city", label: "City", placeholder: "Mumbai" },
          { key: "admin_email", label: "Admin Email", type: "email", placeholder: "admin@school.edu", required: true },
          { key: "plan", label: "Plan", placeholder: "starter / growth / scale" },
        ]}
        onSubmit={(data) => {
          toast.success(`Institute "${data.name || "New Institute"}" created successfully!`);
        }}
      />
    </div>
  );
}
// ─────────────────────────────────────────────────────────────
function Institutes() {
  const [filter, setFilter] = useState<"all" | "active" | "trial" | "past_due">("all");
  const filtered = filter === "all" ? founderInstitutes : founderInstitutes.filter((i) => i.status === filter);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Institutes"
        subtitle={`${founderInstitutes.length} total institutes • ${founderInstitutes.filter(i => i.status === "active").length} active • ${founderInstitutes.filter(i => i.status === "trial").length} on trial`}
        action={<Button size="sm" onClick={() => toast.success("Access code generated for new institute!")}><Plus className="h-4 w-4" />Provision institute</Button>}
      />

      {/* Filter tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-thin">
        {[
          { k: "all", label: "All" },
          { k: "active", label: "Active" },
          { k: "trial", label: "Trial" },
          { k: "past_due", label: "Past due" },
        ].map((t) => (
          <button
            key={t.k}
            onClick={() => setFilter(t.k as typeof filter)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all",
              filter === t.k
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Institutes grid */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((inst, i) => (
          <motion.div
            key={inst.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            whileHover={{ y: -2 }}
            className="group rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-lift"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold text-white"
                  style={{ background: inst.logoColor }}
                >
                  {inst.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                </div>
                <div>
                  <div className="text-sm font-semibold">{inst.name}</div>
                  <div className="text-xs text-muted-foreground">{inst.city} • {inst.joinedDays}d ago</div>
                </div>
              </div>
              <StatusBadge status={inst.status} />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg border border-border bg-background/40 p-2.5">
                <div className="text-[10px] text-muted-foreground">Students</div>
                <div className="text-sm font-semibold tabular-nums">{inst.students}</div>
              </div>
              <div className="rounded-lg border border-border bg-background/40 p-2.5">
                <div className="text-[10px] text-muted-foreground">Teachers</div>
                <div className="text-sm font-semibold tabular-nums">{inst.teachers}</div>
              </div>
              <div className="rounded-lg border border-border bg-background/40 p-2.5">
                <div className="text-[10px] text-muted-foreground">MRR</div>
                <div className="text-sm font-semibold tabular-nums">₹{inst.mrr.toLocaleString("en-IN")}</div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
              <span className="text-xs font-medium text-muted-foreground">{inst.plan} plan</span>
              <button
                onClick={() => toast.success(`Opening ${inst.name} details...`)}
                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                View <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <EmptyState
          icon={<Building2 className="h-5 w-5" />}
          title="No institutes match this filter"
          description="Try selecting a different status filter."
        />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Subscriptions
// ─────────────────────────────────────────────────────────────
function Subscriptions() {
  const totalMRR = founderInstitutes.reduce((sum, i) => sum + i.mrr, 0);
  const arr = totalMRR * 12;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Subscriptions"
        subtitle="MRR, ARR, plan distribution, and payment health."
        action={<Button size="sm" onClick={() => downloadReport("subscriptions", "csv")}><Download className="h-4 w-4" />Export CSV</Button>}
      />

      {/* Top metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "MRR", value: `₹${(totalMRR / 1000).toFixed(0)}K`, delta: "+12.4%", icon: <IndianRupee className="h-4 w-4" /> },
          { label: "ARR", value: `₹${(arr / 100000).toFixed(2)}Cr`, delta: "+12.4%", icon: <TrendingUp className="h-4 w-4" /> },
          { label: "Avg MRR / institute", value: `₹${Math.round(totalMRR / founderInstitutes.length).toLocaleString("en-IN")}`, delta: "+4.2%", icon: <CreditCard className="h-4 w-4" /> },
          { label: "Active subscriptions", value: String(founderInstitutes.filter(i => i.status === "active").length), delta: "+3", icon: <Activity className="h-4 w-4" /> },
        ].map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">{m.icon}</div>
              <span className="inline-flex items-center gap-0.5 text-xs font-medium text-emerald-600">
                <ArrowUpRight className="h-3 w-3" />
                {m.delta}
              </span>
            </div>
            <div className="mt-3 text-2xl font-semibold tracking-tight tabular-nums">{m.value}</div>
            <div className="text-xs text-muted-foreground">{m.label}</div>
          </motion.div>
        ))}
      </div>

      {/* MRR by plan bar */}
      <DashCard className="p-6">
        <SectionTitle title="MRR contribution by plan" />
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={[
            { plan: "Starter", mrr: 58 * 3500, count: 58 },
            { plan: "Growth", mrr: 47 * 12000, count: 47 },
            { plan: "Scale", mrr: 28 * 30000, count: 28 },
            { plan: "Enterprise", mrr: 9 * 96000, count: 9 },
          ]}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.005 230)" vertical={false} />
            <XAxis dataKey="plan" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.01 230)" }} tickFormatter={(v) => `₹${v / 1000}K`} />
            <Tooltip
              contentStyle={{ background: "oklch(1 0 0)", border: "1px solid oklch(0.92 0.005 230)", borderRadius: 12, fontSize: 12 }}
              formatter={(v: number) => [`₹${v.toLocaleString("en-IN")}`, "MRR"]}
            />
            <Bar dataKey="mrr" fill="oklch(0.55 0.22 277)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </DashCard>

      {/* Subscription table */}
      <DashCard className="overflow-hidden">
        <div className="border-b border-border p-6 pb-4">
          <SectionTitle title="All subscriptions" action={<button className="text-xs text-primary hover:underline">Export</button>} />
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs text-muted-foreground">
              <tr>
                <th className="px-6 py-3 text-left font-medium">Institute</th>
                <th className="px-6 py-3 text-left font-medium">Plan</th>
                <th className="px-6 py-3 text-left font-medium">Status</th>
                <th className="px-6 py-3 text-right font-medium">MRR</th>
                <th className="px-6 py-3 text-right font-medium">Students</th>
                <th className="px-6 py-3 text-right font-medium">Teachers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {founderInstitutes.map((i) => (
                <tr key={i.id} className="hover:bg-muted/30">
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="h-7 w-7 rounded-md text-[10px] font-bold text-white flex items-center justify-center" style={{ background: i.logoColor }}>
                        {i.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                      </div>
                      <div>
                        <div className="font-medium">{i.name}</div>
                        <div className="text-[11px] text-muted-foreground">{i.city}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-3"><span className="font-medium">{i.plan}</span></td>
                  <td className="px-6 py-3"><StatusBadge status={i.status} /></td>
                  <td className="px-6 py-3 text-right font-semibold tabular-nums">₹{i.mrr.toLocaleString("en-IN")}</td>
                  <td className="px-6 py-3 text-right tabular-nums">{i.students}</td>
                  <td className="px-6 py-3 text-right tabular-nums">{i.teachers}</td>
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
// Access Codes
// ─────────────────────────────────────────────────────────────
function AccessCodes() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopied(code);
    toast.success(`Code ${code} copied to clipboard`);
    setTimeout(() => setCopied(null), 1500);
  };

  const generate = () => {
    toast.success("New access code generated: GENESIS-EDU-X7K2");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Access Codes"
        subtitle="Provision new institutes with one-time access codes. Codes expire after first use."
        action={<Button size="sm" onClick={generate}><KeyRound className="h-4 w-4" />Generate code</Button>}
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total codes", value: accessCodes.length, icon: <KeyRound className="h-4 w-4" /> },
          { label: "Used", value: accessCodes.filter(c => c.status === "used").length, icon: <CheckCircle2 className="h-4 w-4" /> },
          { label: "Available", value: accessCodes.filter(c => c.status === "unused").length, icon: <Plus className="h-4 w-4" /> },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">{s.icon}</div>
              <div>
                <div className="text-2xl font-semibold tabular-nums">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Codes list */}
      <DashCard className="overflow-hidden">
        <div className="border-b border-border p-6 pb-4">
          <SectionTitle title="All access codes" />
        </div>
        <div className="divide-y divide-border">
          {accessCodes.map((c, i) => (
            <motion.div
              key={c.code}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="flex items-center gap-4 px-6 py-3.5 hover:bg-muted/30"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <KeyRound className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <code className="font-mono text-sm font-semibold tracking-tight">{c.code}</code>
                  <button
                    onClick={() => copy(c.code)}
                    className="text-muted-foreground hover:text-primary"
                    aria-label="Copy code"
                  >
                    {copied === c.code ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>
                <div className="truncate text-xs text-muted-foreground">
                  {c.institute === "—" ? "Available for use" : `Used by ${c.usedBy} on ${c.usedAt}`}
                </div>
              </div>
              <StatusBadge status={c.status === "used" ? "active" : "invited"} />
            </motion.div>
          ))}
        </div>
      </DashCard>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Reports
// ─────────────────────────────────────────────────────────────
function Reports() {
  const reports = [
    { title: "MRR & churn trend", desc: "Monthly MRR, new logos, churned logos, net revenue retention.", period: "Last 12 months", icon: <TrendingUp className="h-4 w-4" />, color: "bg-emerald-500/10 text-emerald-600" },
    { title: "Institute health", desc: "Active students, attendance rate, payment status per institute.", period: "Last 30 days", icon: <Building2 className="h-4 w-4" />, color: "bg-purple-500/10 text-purple-600" },
    { title: "AI attendance usage", desc: "Total face matches, accuracy %, avg latency by institute.", period: "Last 7 days", icon: <Activity className="h-4 w-4" />, color: "bg-amber-500/10 text-amber-600" },
    { title: "Subscription breakdown", desc: "Plan-wise counts, MRR contribution, upgrade/downgrade flows.", period: "Current month", icon: <CreditCard className="h-4 w-4" />, color: "bg-sky-500/10 text-sky-600" },
    { title: "User engagement", desc: "DAU, WAU, MAU by role. Active vs dormant accounts.", period: "Last 30 days", icon: <Users className="h-4 w-4" />, color: "bg-rose-500/10 text-rose-600" },
    { title: "Founder board deck", desc: "Auto-generated investor-ready PDF with key metrics.", period: "Last quarter", icon: <FileText className="h-4 w-4" />, color: "bg-zinc-500/10 text-zinc-600" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        subtitle="Auto-generated reports for board meetings, ops reviews, and investor updates."
        action={<Button size="sm" onClick={() => toast.info("Report scheduler opened — set a recurring schedule")}><Plus className="h-4 w-4" />Schedule report</Button>}
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reports.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -2 }}
            className="group cursor-pointer rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-lift"
            onClick={() => toast.success(`Generating "${r.title}" PDF...`)}
          >
            <div className="flex items-start justify-between">
              <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", r.color)}>
                {r.icon}
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
            </div>
            <h3 className="mt-3 text-sm font-semibold">{r.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{r.desc}</p>
            <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
              <span className="text-[11px] text-muted-foreground">{r.period}</span>
              <span className="text-[11px] font-medium text-primary">Download PDF</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Settings
// ─────────────────────────────────────────────────────────────
function SettingsPage() {
  const sections = [
    { title: "Profile", desc: "Founder name, email, phone, avatar.", icon: <Crown className="h-4 w-4" /> },
    { title: "Billing", desc: "Founder plan, payment method, invoices.", icon: <CreditCard className="h-4 w-4" /> },
    { title: "Notifications", desc: "Email, push, in-app notification preferences.", icon: <Bell className="h-4 w-4" /> },
    { title: "Team", desc: "Co-founders, operators, support staff access.", icon: <Users className="h-4 w-4" /> },
    { title: "Security", desc: "2FA, sessions, API keys, audit log.", icon: <SettingsIcon className="h-4 w-4" /> },
    { title: "Branding", desc: "Logo, colors, custom domain, email templates.", icon: <Mail className="h-4 w-4" /> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" subtitle="Manage your founder account, team, and platform preferences." />

      <div className="grid gap-4 md:grid-cols-2">
        {sections.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-lift"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              {s.icon}
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold">{s.title}</div>
              <div className="text-xs text-muted-foreground">{s.desc}</div>
            </div>
            <button className="text-xs font-medium text-primary hover:underline">Edit</button>
          </motion.div>
        ))}
      </div>

      {/* Account info preview */}
      <DashCard className="p-6">
        <SectionTitle title="Account" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Founder name</label>
            <div className="mt-1 rounded-lg border border-border bg-background/40 px-3 py-2 text-sm">Yash Praj</div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Email</label>
            <div className="mt-1 rounded-lg border border-border bg-background/40 px-3 py-2 text-sm">founder@snapclass.ai</div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Phone</label>
            <div className="mt-1 rounded-lg border border-border bg-background/40 px-3 py-2 text-sm">+91 98765 43210</div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Role</label>
            <div className="mt-1 rounded-lg border border-border bg-background/40 px-3 py-2 text-sm capitalize">Founder & Super Admin</div>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <Button size="sm" onClick={() => toast.success("Profile saved successfully!")}>Save changes</Button>
          <Button variant="outline" size="sm" onClick={() => toast.info("Password reset link sent to your email")}>Reset password</Button>
        </div>
      </DashCard>

      <SessionsCard />
    </div>
  );
}
