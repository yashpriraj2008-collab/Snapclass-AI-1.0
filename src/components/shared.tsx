"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedCounter, hoverLift } from "@/lib/motion";
import type { Metric } from "@/lib/mock-data";

// ── Glass Card — premium glassmorphism with hover depth ────────
export function GlassCard({
  children,
  className,
  hover = true,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}) {
  return (
    <motion.div
      onClick={onClick}
      {...(hover ? hoverLift : {})}
      className={cn(
        "glass rounded-2xl shadow-soft",
        hover && "transition-shadow hover:shadow-lift",
        onClick && "cursor-pointer",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

// ── Metric Card — premium with gradient accent + 3D hover ──────
export function MetricCard({ metric, index = 0 }: { metric: Metric; index?: number }) {
  const TrendIcon =
    metric.trend === "up" ? TrendingUp : metric.trend === "down" ? TrendingDown : Minus;
  const trendColor =
    metric.trend === "up"
      ? "text-emerald-600 bg-emerald-500/10"
      : metric.trend === "down"
      ? "text-rose-600 bg-rose-500/10"
      : "text-muted-foreground bg-muted";

  // For churn-style "down is good" metrics
  const isInverseGood = metric.trend === "down" && metric.label.toLowerCase().includes("churn");

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, transition: { type: "spring", stiffness: 400, damping: 25 } }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:shadow-lift"
    >
      {/* Gradient accent — top-left glow on hover */}
      <div className="pointer-events-none absolute -left-12 -top-12 h-32 w-32 rounded-full bg-brand-radial opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

      {/* Sparkline backdrop */}
      <Sparkline data={metric.spark} className="absolute inset-x-0 bottom-0 h-16 opacity-[0.07]" />

      <div className="relative flex items-start justify-between">
        <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
        <span
          className={cn(
            "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold",
            isInverseGood ? "text-emerald-600 bg-emerald-500/10" : trendColor
          )}
        >
          <TrendIcon className="h-3 w-3" />
          {metric.delta > 0 ? "+" : ""}
          {metric.delta}
          {metric.suffix === "%" ? "pp" : "%"}
        </span>
      </div>

      <div className="relative mt-3 flex items-baseline gap-1">
        <AnimatedCounter
          value={metric.value}
          prefix={metric.prefix ?? ""}
          suffix={metric.suffix ?? ""}
          decimals={metric.suffix === "%" || metric.value % 1 !== 0 ? 1 : 0}
          className="text-3xl font-semibold tracking-tight tabular-nums"
        />
      </div>

      <div className="relative mt-3">
        <Sparkline data={metric.spark} className="h-8 w-full" stroke />
      </div>
    </motion.div>
  );
}

// ── Sparkline ──────────────────────────────────────────────────
export function Sparkline({
  data,
  className,
  stroke = false,
}: {
  data: number[];
  className?: string;
  stroke?: boolean;
}) {
  if (!data.length) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 100;
  const h = 32;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");

  const isUp = data[data.length - 1] >= data[0];
  const color = stroke
    ? isUp
      ? "oklch(0.55 0.22 277)"  // brand indigo for up
      : "oklch(0.58 0.21 25)"   // rose for down
    : "currentColor";

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      className={cn("text-foreground", className)}
    >
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

// ── Section Heading ────────────────────────────────────────────
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground shadow-soft"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary pulse-dot" />
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg",
            align === "center" ? "mx-auto" : ""
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

// ── Empty State ────────────────────────────────────────────────
export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
      {icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
          {icon}
        </div>
      )}
      <h3 className="text-base font-semibold">{title}</h3>
      {description && (
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

// ── Skeleton ───────────────────────────────────────────────────
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("shimmer rounded-md", className)} />;
}

// ── Status badge ───────────────────────────────────────────────
export function StatusBadge({
  status,
}: {
  status: "active" | "trial" | "past_due" | "churned" | "invited" | "paused" | "excellent" | "at_risk" | "completed" | "in_progress" | "upcoming" | "present" | "absent" | "late";
}) {
  const map: Record<string, string> = {
    active: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    trial: "bg-indigo-500/10 text-indigo-700 dark:text-indigo-400",
    past_due: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
    churned: "bg-rose-500/10 text-rose-700 dark:text-rose-400",
    invited: "bg-violet-500/10 text-violet-700 dark:text-violet-400",
    paused: "bg-zinc-500/10 text-zinc-700 dark:text-zinc-400",
    excellent: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    at_risk: "bg-rose-500/10 text-rose-700 dark:text-rose-400",
    completed: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    in_progress: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
    upcoming: "bg-indigo-500/10 text-indigo-700 dark:text-indigo-400",
    present: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    absent: "bg-rose-500/10 text-rose-700 dark:text-rose-400",
    late: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  };
  const label = status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
        map[status]
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}

// ── Avatar (initials) ──────────────────────────────────────────
export function InitialsAvatar({
  name,
  color,
  size = "md",
}: {
  name: string;
  color: string;
  size?: "sm" | "md" | "lg";
}) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const sizes = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-12 w-12 text-base",
  };
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-semibold text-white",
        sizes[size]
      )}
      style={{ backgroundColor: color }}
    >
      {initials}
    </div>
  );
}
