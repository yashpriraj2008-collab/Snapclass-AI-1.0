"use client";

import { motion } from "framer-motion";
import { UserPlus, Building2, Sparkles, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store";

const steps = [
  {
    icon: <UserPlus className="h-5 w-5" />,
    step: "01",
    title: "Sign up & invite team",
    desc: "Create your institute in under 60 seconds. Add admins and teachers via email invites or access codes — no IT help needed.",
    color: "from-emerald-500 to-emerald-700",
  },
  {
    icon: <Building2 className="h-5 w-5" />,
    step: "02",
    title: "Upload students & classes",
    desc: "Bulk-import a CSV of students, set up classes and subjects, and enroll students in seconds. Face enrollment takes 30 seconds per student.",
    color: "from-purple-500 to-purple-700",
  },
  {
    icon: <Sparkles className="h-5 w-5" />,
    step: "03",
    title: "AI attendance runs itself",
    desc: "Open any device with a camera — students walk in and attendance marks itself. Dashboards update in real-time. Parents get instant alerts.",
    color: "from-amber-500 to-orange-600",
  },
];

export function HowItWorks() {
  const goAuth = useAppStore((s) => s.goAuth);

  return (
    <section id="how" className="relative py-20 sm:py-28">
      {/* Subtle bg */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-accent/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="How it works"
          title="From signup to first AI attendance in under 2 hours"
          subtitle="A typical 500-student institute goes live the same afternoon. No migrations, no consultants, no IT tickets."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              {/* Step number watermark */}
              <span className="pointer-events-none absolute right-4 top-4 text-5xl font-bold text-foreground/5">
                {s.step}
              </span>

              <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${s.color} text-white shadow-lg`}>
                {s.icon}
              </div>
              <h3 className="mt-4 text-base font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>

              {/* Connector arrow */}
              {i < steps.length - 1 && (
                <div className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 lg:block">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full border border-border bg-card shadow-soft">
                    <ArrowRight className="h-3 w-3 text-muted-foreground" />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex justify-center"
        >
          <Button variant="gradient" size="lg" onClick={() => goAuth("founder")}>
            Get started free
            <ArrowRight className="h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
