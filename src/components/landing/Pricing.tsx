"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store";
import { TiltCard } from "@/lib/motion";
import { pricingPlans } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function Pricing() {
  const [annual, setAnnual] = useState(true);
  const goAuth = useAppStore((s) => s.goAuth);

  return (
    <section id="pricing" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, transparent, scale-as-you-grow"
          subtitle="Start free for 14 days. No credit card required. Upgrade when you're ready. Cancel anytime."
        />

        {/* Billing toggle */}
        <div className="mt-8 flex items-center justify-center">
          <div className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-1 shadow-soft">
            <button
              onClick={() => setAnnual(false)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-all",
                !annual ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-all",
                annual ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              Annual
              <span className="ml-1.5 inline-flex items-center rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                Save 17%
              </span>
            </button>
          </div>
        </div>

        {/* Plan cards */}
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {pricingPlans.map((plan, i) => {
            const price = annual ? plan.annual : plan.monthly;
            const period = annual ? "/year" : "/month";
            const monthlyEq = annual ? Math.round(plan.annual / 12) : plan.monthly;

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={cn(plan.highlight && "lg:-translate-y-3")}
              >
                <TiltCard
                  intensity={plan.highlight ? 6 : 4}
                  className={cn(
                    "relative overflow-hidden rounded-2xl border bg-card p-6 transition-shadow h-full",
                    plan.highlight
                      ? "border-gradient shadow-glow"
                      : "border-border shadow-soft hover:shadow-lift"
                  )}
                >
                  {plan.highlight && (
                    <>
                      <div className="absolute inset-x-0 -top-px h-px bg-brand-gradient" />
                      <div className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-brand-gradient px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                        <Sparkles className="h-3 w-3" />
                        Most popular
                      </div>
                    </>
                  )}

                  <div className="flex flex-col h-full">
                    <h3 className="text-lg font-semibold tracking-tight">{plan.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{plan.tagline}</p>

                    <div className="mt-5 flex items-baseline gap-1">
                      <span className="text-4xl font-semibold tracking-tight tabular-nums">
                        ₹{price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-sm text-muted-foreground">{period}</span>
                    </div>
                    {annual && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        ≈ ₹{monthlyEq.toLocaleString("en-IN")}/month, billed yearly
                      </p>
                    )}

                    <Button
                      onClick={() => goAuth("founder")}
                      variant={plan.highlight ? "gradient" : "outline"}
                      className="mt-5 w-full"
                    >
                      {plan.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Button>

                  <div className="my-6 h-px bg-border" />

                  <ul className="space-y-2.5 text-sm">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-gradient-soft">
                          <Check className="h-3 w-3 text-primary" />
                        </div>
                        <span className="text-foreground/90">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Enterprise strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-gradient-to-r from-accent/40 to-transparent p-6 sm:flex-row"
        >
          <div>
            <h3 className="text-base font-semibold">Need 5,000+ students across multiple branches?</h3>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Talk to us about Enterprise — custom AI fine-tuning, dedicated infra, and white-glove onboarding.
            </p>
          </div>
          <Button variant="outline" className="shrink-0" onClick={() => useAppStore.getState().goContact()}>
            Book a demo
            <ArrowRight className="h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
