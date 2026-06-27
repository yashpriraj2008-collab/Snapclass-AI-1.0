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
    | "overview" | "institutes" | "subscriptions" | "access-codes" | "payments" | "ai-usage" | "reports" | "notifications" | "settings" | "leads";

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
    case "leads": return <Leads />;
    default: return <Overview />;
  }
}

// ─────────────────────────────────────────────────────────────
// Overview
// ─────────────────────────────────────────────────────────────
function Overview() {
  const [showCreate, setShowCreate] = useState(false);
  const setDashboardPage = useAppStore((s) => s.setDashboardPage);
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

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {[
          { label: "Add Institute", icon: <Building2 className="h-4 w-4" />, action: () => setShowCreate(true) },
          { label: "Generate Code", icon: <KeyRound className="h-4 w-4" />, action: () => setDashboardPage("access-codes") },
          { label: "View Leads", icon: <Mail className="h-4 w-4" />, action: () => setDashboardPage("leads") },
          { label: "View Institutes", icon: <Users className="h-4 w-4" />, action: () => setDashboardPage("institutes") },
          { label: "Reports", icon: <FileText className="h-4 w-4" />, action: () => setDashboardPage("reports") },
        ].map((qa, i) => (
          <motion.button
            key={qa.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -2 }}
            onClick={qa.action}
            className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 shadow-soft transition-shadow hover:shadow-lift"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-gradient-soft text-primary">
              {qa.icon}
            </div>
            <span className="text-xs font-medium">{qa.label}</span>
          </motion.button>
        ))}
      </div>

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
  const [institutes, setInstitutes] = useState(founderInstitutes);
  const [editing, setEditing] = useState<typeof founderInstitutes[0] | null>(null);
  const filtered = filter === "all" ? institutes : institutes.filter((i) => i.status === filter);

  const toggleStatus = (id: string) => {
    setInstitutes((prev) => prev.map((i) =>
      i.id === id
        ? { ...i, status: i.status === "active" ? "churned" : "active" }
        : i
    ));
    const inst = institutes.find((i) => i.id === id);
    toast.success(`${inst?.name} ${inst?.status === "active" ? "deactivated" : "activated"}`);
  };

  const saveEdit = (data: Record<string, string>) => {
    if (!editing) return;
    setInstitutes((prev) => prev.map((i) =>
      i.id === editing.id
        ? { ...i, name: data.name || i.name, city: data.city || i.city, plan: (data.plan as typeof i.plan) || i.plan }
        : i
    ));
    toast.success(`${data.name || editing.name} updated successfully`);
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Institutes"
        subtitle={`${institutes.length} total institutes • ${institutes.filter(i => i.status === "active").length} active • ${institutes.filter(i => i.status === "trial").length} on trial`}
        action={<Button size="sm" onClick={() => toast.success("Provisioning form opened — generate access code for new institute")}><Plus className="h-4 w-4" />Provision institute</Button>}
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
              <div className="flex gap-2">
                <button
                  onClick={() => setEditing(inst)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => toggleStatus(inst.id)}
                  className={cn(
                    "inline-flex items-center gap-1 text-xs font-medium hover:underline",
                    inst.status === "active" ? "text-rose-600" : "text-emerald-600"
                  )}
                >
                  {inst.status === "active" ? "Deactivate" : "Activate"}
                </button>
              </div>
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

      {/* Edit Modal */}
      <CreateModal
        open={!!editing}
        onClose={() => setEditing(null)}
        title={`Edit — ${editing?.name ?? ""}`}
        fields={[
          { key: "name", label: "Institute Name", placeholder: editing?.name, required: true },
          { key: "city", label: "City", placeholder: editing?.city },
          { key: "plan", label: "Plan (Starter/Growth/Scale/Enterprise)", placeholder: editing?.plan },
        ]}
        onSubmit={saveEdit}
      />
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
  const [codes, setCodes] = useState(accessCodes);

  const copy = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopied(code);
    toast.success(`Code ${code} copied to clipboard`);
    setTimeout(() => setCopied(null), 1500);
  };

  const copyInviteMessage = (code: string) => {
    const msg = `You're invited to join SnapClass AI!\n\nUse access code: ${code}\n\nRegister at: https://snapclass.ai/auth\n\nSnapClass AI — AI-powered school management with face-recognition attendance.`;
    navigator.clipboard?.writeText(msg);
    toast.success("Invite message copied to clipboard!");
  };

  const generate = () => {
    const newCode = `SC-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Math.random().toString(36).slice(2, 4).toUpperCase()}`;
    setCodes((prev) => [{ code: newCode, institute: "—", status: "unused", usedBy: "—", usedAt: "—" }, ...prev]);
    toast.success(`New access code generated: ${newCode}`);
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
          { label: "Total codes", value: codes.length, icon: <KeyRound className="h-4 w-4" /> },
          { label: "Used", value: codes.filter(c => c.status === "used").length, icon: <CheckCircle2 className="h-4 w-4" /> },
          { label: "Available", value: codes.filter(c => c.status === "unused").length, icon: <Plus className="h-4 w-4" /> },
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
          {codes.map((c, i) => (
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
                  <button
                    onClick={() => copyInviteMessage(c.code)}
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    Copy invite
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

// ─────────────────────────────────────────────────────────────
// Leads — Contact message management
// ─────────────────────────────────────────────────────────────
function Leads() {
  const [leads, setLeads] = useState([
    { id: "l1", name: "Naresh Kumar", institute: "Sunrise Coaching Centre", email: "naresh@gmail.com", phone: "+91 98765 43210", inquiry_type: "Book a Demo", student_count: "50-200", subject: "Want to see AI attendance demo", message: "We have 150 students and want to automate attendance. Can you show us a demo?", status: "new", created_at: "2026-06-25", preferred_contact: "WhatsApp" },
    { id: "l2", name: "Priya Sharma", institute: "Delhi Public School", email: "priya@dps.edu", phone: "+91 99876 54321", inquiry_type: "Pricing", student_count: "1000+", subject: "Pricing for 2000 students", message: "We have 2000 students across 3 branches. What's the best plan for us?", status: "contacted", created_at: "2026-06-24", preferred_contact: "Phone call" },
    { id: "l3", name: "Rajesh Mehta", institute: "Bright Future Classes", email: "rajesh@brightfuture.in", phone: "+91 98111 22233", inquiry_type: "Technical Support", student_count: "Under 50", subject: "FaceID not working on tablet", message: "The AI attendance camera doesn't open on our Samsung tablet.", status: "new", created_at: "2026-06-26", preferred_contact: "Email" },
    { id: "l4", name: "Sunita Reddy", institute: "Apex Academy", email: "sunita@apex.edu", phone: "+91 90000 11111", inquiry_type: "Partnership", student_count: "200-1000", subject: "Partnership opportunity", message: "We're a chain of 5 schools interested in a long-term partnership.", status: "closed", created_at: "2026-06-20", preferred_contact: "WhatsApp" },
    { id: "l5", name: "Mohammed Ali", institute: "Faizan Classes", email: "ali@faizan.in", phone: "+91 88888 99999", inquiry_type: "General Question", student_count: "50-200", subject: "GST invoice question", message: "Do you provide GST invoices for the subscription payments?", status: "spam", created_at: "2026-06-18", preferred_contact: "Email" },
  ]);

  const [filter, setFilter] = useState<"all" | "new" | "contacted" | "closed" | "spam">("all");
  const filtered = filter === "all" ? leads : leads.filter((l) => l.status === filter);

  const counts = {
    new: leads.filter((l) => l.status === "new").length,
    contacted: leads.filter((l) => l.status === "contacted").length,
    closed: leads.filter((l) => l.status === "closed").length,
    spam: leads.filter((l) => l.status === "spam").length,
  };

  const updateStatus = (id: string, status: string) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    toast.success(`Lead marked as ${status}`);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Leads" subtitle={`${leads.length} total leads • ${counts.new} new • ${counts.contacted} contacted`} />

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "New", value: counts.new, color: "text-indigo-600", bg: "bg-indigo-500/10" },
          { label: "Contacted", value: counts.contacted, color: "text-amber-600", bg: "bg-amber-500/10" },
          { label: "Closed", value: counts.closed, color: "text-emerald-600", bg: "bg-emerald-500/10" },
          { label: "Spam", value: counts.spam, color: "text-rose-600", bg: "bg-rose-500/10" },
        ].map((s) => (
          <div key={s.label} className={cn("rounded-xl border border-border p-4 text-center", s.bg)}>
            <div className={cn("text-2xl font-semibold tabular-nums", s.color)}>{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-thin">
        {[
          { k: "all", label: "All" },
          { k: "new", label: `New (${counts.new})` },
          { k: "contacted", label: `Contacted (${counts.contacted})` },
          { k: "closed", label: `Closed (${counts.closed})` },
          { k: "spam", label: `Spam (${counts.spam})` },
        ].map((t) => (
          <button key={t.k} onClick={() => setFilter(t.k as typeof filter)} className={cn("shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all", filter === t.k ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground")}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Leads list */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <EmptyState icon={<Mail className="h-5 w-5" />} title="No leads found" description="Leads from the contact form will appear here." />
        ) : (
          filtered.map((lead, i) => (
            <motion.div key={lead.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient-soft text-primary">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold">{lead.name}</h3>
                      <StatusBadge status={lead.status === "new" ? "invited" : lead.status === "contacted" ? "in_progress" : lead.status === "closed" ? "completed" : "churned"} />
                    </div>
                    <p className="text-xs text-muted-foreground">{lead.institute} • {lead.email} • {lead.phone}</p>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium">{lead.inquiry_type}</span>
                      <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium">{lead.student_count} students</span>
                      <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium">Prefers: {lead.preferred_contact}</span>
                      <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium">{lead.created_at}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-3 rounded-lg border border-border bg-background/40 p-3">
                <div className="text-xs font-semibold text-muted-foreground">Subject: {lead.subject}</div>
                <p className="mt-1 text-xs text-foreground/80">{lead.message}</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {lead.status !== "contacted" && <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => updateStatus(lead.id, "contacted")}>Mark Contacted</Button>}
                {lead.status !== "closed" && <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => updateStatus(lead.id, "closed")}>Mark Closed</Button>}
                {lead.status !== "spam" && <Button size="sm" variant="ghost" className="h-7 text-xs text-rose-600" onClick={() => updateStatus(lead.id, "spam")}>Mark Spam</Button>}
                <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => toast.info(`Composing email to ${lead.email}...`)}><Mail className="h-3 w-3" /> Reply</Button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
