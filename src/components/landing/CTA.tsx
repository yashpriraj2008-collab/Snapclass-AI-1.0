"use client";

import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store";

export function CTA() {
  const goAuth = useAppStore((s) => s.goAuth);

  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-emerald-600 to-emerald-800 p-10 shadow-lift sm:p-16"
        >
          {/* Decorative grid */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }} />

          {/* Glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-10 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="relative flex flex-col items-center text-center text-white">
            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur"
            >
              <GraduationCap className="h-7 w-7" />
            </motion.div>

            <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
              Ready to modernize your institute?
            </h2>

            <p className="mt-4 max-w-2xl text-pretty text-base text-white/80 sm:text-lg">
              Join 142+ schools and coaching centres using SnapClass AI to run attendance,
              classes, and billing in one premium platform. Setup takes 2 hours.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                size="lg"
                variant="secondary"
                onClick={() => goAuth("founder")}
                className="w-full sm:w-auto"
              >
                Start 14-day free trial
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="ghost"
                onClick={() => {
                  document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full text-white hover:bg-white/10 hover:text-white sm:w-auto"
              >
                <Sparkles className="h-4 w-4" />
                Compare plans
              </Button>
            </div>

            <p className="mt-6 text-xs text-white/60">
              No credit card required • Cancel anytime • GST invoices included
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
