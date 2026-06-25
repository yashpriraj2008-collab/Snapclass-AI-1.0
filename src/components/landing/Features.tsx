"use client";

import { motion } from "framer-motion";
import {
  Camera, Building2, LineChart, Users, CreditCard, Bell,
  ShieldCheck, Zap, Lock,
} from "lucide-react";
import { SectionHeading } from "@/components/shared";
import { features } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ReactNode> = {
  camera: <Camera className="h-5 w-5" />,
  building: <Building2 className="h-5 w-5" />,
  chart: <LineChart className="h-5 w-5" />,
  users: <Users className="h-5 w-5" />,
  card: <CreditCard className="h-5 w-5" />,
  bell: <Bell className="h-5 w-5" />,
};

const trustBadges = [
  { icon: <ShieldCheck className="h-4 w-4" />, label: "SOC 2 Type II" },
  { icon: <Lock className="h-4 w-4" />, label: "Row-level security" },
  { icon: <Zap className="h-4 w-4" />, label: "99.9% uptime SLA" },
];

export function Features() {
  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Features"
          title={<>Everything your institute needs,<br className="hidden sm:block" /> nothing it doesn&apos;t</>}
          subtitle="Six core modules that replace a dozen disjointed tools — attendance, dashboards, billing, classes, reports, and notifications, unified in one premium interface."
        />

        {/* Feature grid */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"
            >
              {/* Hover glow */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  {iconMap[f.icon]}
                </div>
                <h3 className="mt-4 text-base font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
        >
          {trustBadges.map((b) => (
            <span
              key={b.label}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-soft"
              )}
            >
              <span className="text-primary">{b.icon}</span>
              {b.label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
