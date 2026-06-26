"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, Sparkles, TrendingUp, Users, GraduationCap, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store";
import { AnimatedCounter, MouseGlow } from "@/lib/motion";
import { landingStats } from "@/lib/mock-data";

const statIcons: Record<number, React.ReactNode> = {
  0: <Users key="0" className="h-4 w-4" />,
  1: <GraduationCap key="1" className="h-4 w-4" />,
  2: <Sparkles key="2" className="h-4 w-4" />,
  3: <TrendingUp key="3" className="h-4 w-4" />,
};

export function Hero() {
  const goAuth = useAppStore((s) => s.goAuth);

  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
      {/* Mesh + grid background */}
      <div className="absolute inset-0 -z-10 bg-mesh" />
      <div className="absolute inset-0 -z-10 bg-grid opacity-50" />

      {/* Floating gradient blobs */}
      <div className="blob -top-20 left-10 h-72 w-72 bg-indigo-500/30" style={{ animationDelay: "0s" }} />
      <div className="blob top-40 right-20 h-80 w-80 bg-violet-500/25" style={{ animationDelay: "-7s" }} />
      <div className="blob bottom-0 left-1/3 h-64 w-64 bg-pink-500/20" style={{ animationDelay: "-14s" }} />

      {/* Mouse glow follower */}
      <MouseGlow />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Announcement pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5 text-xs font-medium shadow-soft backdrop-blur"
        >
          <span className="flex h-5 items-center rounded-full bg-brand-gradient px-2 text-[10px] font-semibold uppercase tracking-wide text-white">
            New
          </span>
          <span className="text-muted-foreground">
            AI Attendance 2.0 — 99.2% accuracy, on-device
          </span>
          <ArrowRight className="h-3 w-3 text-muted-foreground" />
        </motion.div>

        {/* Headline with animated gradient */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl text-balance text-center text-4xl font-semibold tracking-tight sm:text-6xl md:text-7xl"
        >
          The modern OS for <span className="text-gradient animate-gradient">schools &amp; coaching</span> institutes
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-6 max-w-2xl text-pretty text-center text-base text-muted-foreground sm:text-lg"
        >
          AI face-recognition attendance, real-time dashboards, multi-tenant architecture,
          and Razorpay-powered subscriptions — all in one premium platform. Built for founders,
          admins, teachers, and students.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button
            variant="gradient"
            size="lg"
            onClick={() => goAuth("founder")}
            className="w-full sm:w-auto"
          >
            Start 14-day free trial
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => {
              document.getElementById("ai-demo")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-full sm:w-auto"
          >
            <PlayCircle className="h-4 w-4" />
            Watch AI attendance demo
          </Button>
        </motion.div>

        {/* Trust line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground"
        >
          {["No credit card required", "Setup in under 2 hours", "GST invoices", "Cancel anytime"].map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              {t}
            </span>
          ))}
        </motion.div>

        {/* Hero dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-14 max-w-5xl"
        >
          {/* Gradient glow under mockup */}
          <div className="absolute -inset-x-10 -bottom-10 top-10 -z-10 rounded-[2rem] bg-brand-gradient opacity-20 blur-3xl" />

          {/* Floating 3D graduation cap — decorative element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.6, type: "spring", stiffness: 200, damping: 18 }}
            className="absolute -top-8 -right-4 z-20 hidden md:block"
          >
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gradient shadow-3d"
              style={{ transformStyle: "preserve-3d" }}
            >
              <GraduationCap className="h-8 w-8 text-white" />
            </motion.div>
          </motion.div>

          {/* Floating sparkles badge — decorative element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.8, type: "spring", stiffness: 200, damping: 18 }}
            className="absolute -bottom-6 -left-4 z-20 hidden md:block"
          >
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 shadow-lift"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-gradient">
                <Sparkles className="h-3.5 w-3.5 text-white" />
              </div>
              <div>
                <div className="text-[10px] font-semibold">AI Powered</div>
                <div className="text-[9px] text-muted-foreground">99.2% accuracy</div>
              </div>
            </motion.div>
          </motion.div>

          <HeroMockup />
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {landingStats.map((s, i) => (
            <div
              key={s.label}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 text-center shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
            >
              <div className="absolute right-3 top-3 text-muted-foreground/40 transition-colors group-hover:text-primary/60">
                {statIcons[i]}
              </div>
              <div className="text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
                <AnimatedCounter
                  value={s.value}
                  suffix={s.suffix}
                  decimals={s.value % 1 !== 0 ? 1 : 0}
                />
              </div>
              <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Hero dashboard mockup — floating glass preview with gradient accents
// ─────────────────────────────────────────────────────────────
function HeroMockup() {
  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="relative rounded-2xl border border-border/80 bg-card p-2 shadow-3d backdrop-blur sm:rounded-3xl sm:p-3"
    >
      {/* Top browser bar */}
      <div className="flex items-center justify-between px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className="hidden items-center gap-1.5 rounded-full border border-border bg-background/60 px-3 py-1 text-[11px] text-muted-foreground sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-primary pulse-dot" />
          app.snapclass.ai/founder
        </div>
        <div className="text-[11px] text-muted-foreground">Live</div>
      </div>

      {/* Mock dashboard content */}
      <div className="grid gap-3 rounded-xl bg-background/60 p-3 sm:grid-cols-12 sm:p-4">
        {/* Sidebar */}
        <aside className="hidden flex-col gap-1 rounded-lg border border-border bg-card p-3 sm:col-span-3 sm:flex">
          <div className="mb-2 flex items-center gap-2 px-2">
            <div className="h-6 w-6 rounded-md bg-brand-gradient" />
            <span className="text-xs font-semibold">Founder</span>
          </div>
          {["Overview", "Institutes", "Subscriptions", "Access codes", "Reports"].map((item, i) => (
            <div
              key={item}
              className={`rounded-md px-2 py-1.5 text-[11px] font-medium ${
                i === 0 ? "bg-primary/10 text-primary" : "text-muted-foreground"
              }`}
            >
              {item}
            </div>
          ))}
        </aside>

        {/* Main panel */}
        <div className="sm:col-span-9">
          {/* Top metrics */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { label: "MRR", value: "₹4.82L", trend: "+12.4%", color: "text-emerald-600" },
              { label: "Institutes", value: "142", trend: "+8.2%", color: "text-emerald-600" },
              { label: "Users", value: "18.4K", trend: "+15.7%", color: "text-emerald-600" },
              { label: "Churn", value: "2.1%", trend: "-0.4pp", color: "text-emerald-600" },
            ].map((m) => (
              <div key={m.label} className="rounded-lg border border-border bg-card p-2.5">
                <div className="text-[10px] text-muted-foreground">{m.label}</div>
                <div className="mt-0.5 text-sm font-semibold">{m.value}</div>
                <div className={`text-[10px] font-medium ${m.color}`}>{m.trend}</div>
              </div>
            ))}
          </div>

          {/* Chart area */}
          <div className="mt-3 rounded-lg border border-border bg-card p-3">
            <div className="mb-2 flex items-center justify-between">
              <div className="text-[11px] font-semibold">Revenue growth</div>
              <div className="text-[10px] text-muted-foreground">Last 7 months</div>
            </div>
            <RevenueChartMini />
          </div>

          {/* Bottom row */}
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-card p-3">
              <div className="mb-1.5 text-[11px] font-semibold">Subscription mix</div>
              <div className="flex h-2 overflow-hidden rounded-full">
                <div className="bg-indigo-500" style={{ width: "41%" }} />
                <div className="bg-violet-500" style={{ width: "33%" }} />
                <div className="bg-pink-500" style={{ width: "20%" }} />
                <div className="bg-amber-500" style={{ width: "6%" }} />
              </div>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] text-muted-foreground">
                <span><span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-indigo-500" />Starter 41%</span>
                <span><span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-violet-500" />Growth 33%</span>
                <span><span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-pink-500" />Scale 20%</span>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card p-3">
              <div className="mb-1.5 text-[11px] font-semibold">Recent activity</div>
              <div className="space-y-1.5">
                {[
                  ["Future Institute", "trial started"],
                  ["Pinnacle School", "upgraded to Enterprise"],
                  ["Apex Academy", "payment overdue"],
                ].map(([a, b]) => (
                  <div key={a} className="flex items-center justify-between text-[10px]">
                    <span className="font-medium text-foreground">{a}</span>
                    <span className="text-muted-foreground">{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function RevenueChartMini() {
  const data = [280, 305, 335, 365, 395, 432, 482];
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 100;
  const h = 50;
  const points = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * (h - 6) - 3}`)
    .join(" ");
  const area = `0,${h} ${points} ${w},${h}`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-16 w-full">
      <defs>
        <linearGradient id="heroGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.55 0.22 277)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="oklch(0.55 0.22 277)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#heroGrad)" />
      <polyline
        points={points}
        fill="none"
        stroke="oklch(0.55 0.22 277)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
