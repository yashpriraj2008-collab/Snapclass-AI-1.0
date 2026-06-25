"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/shared";
import { testimonials } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 5500);
    return () => clearInterval(t);
  }, [paused, next]);

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-accent/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by principals, founders, and faculty"
          subtitle="From single-branch coaching centres to multi-branch school groups — SnapClass AI is trusted across India to run daily operations."
        />

        {/* Featured carousel */}
        <div
          className="relative mx-auto mt-14 max-w-4xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-lift sm:p-10">
            <Quote className="absolute right-6 top-6 h-12 w-12 text-foreground/5" />

            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Stars */}
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <blockquote className="mt-4 text-pretty text-lg leading-relaxed text-foreground/90 sm:text-xl">
                  &ldquo;{testimonials[index].quote}&rdquo;
                </blockquote>

                <div className="mt-6 flex items-center gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold text-white"
                    style={{ backgroundColor: testimonials[index].avatarColor }}
                  >
                    {testimonials[index].initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{testimonials[index].name}</div>
                    <div className="text-xs text-muted-foreground">{testimonials[index].title}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Nav buttons */}
            <div className="mt-6 flex items-center justify-between">
              <div className="flex gap-1.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      i === index ? "w-6 bg-primary" : "w-1.5 bg-border hover:bg-foreground/30"
                    )}
                  />
                ))}
              </div>
              <div className="flex gap-1">
                <Button variant="outline" size="icon" onClick={prev} aria-label="Previous testimonial">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={next} aria-label="Next testimonial">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Mini grid below */}
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.button
              key={t.name}
              onClick={() => setIndex(i)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className={cn(
                "rounded-2xl border p-4 text-left transition-all",
                i === index
                  ? "border-primary bg-primary/5 shadow-soft"
                  : "border-border bg-card hover:border-foreground/20"
              )}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-semibold text-white"
                  style={{ backgroundColor: t.avatarColor }}
                >
                  {t.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-semibold">{t.name}</div>
                  <div className="truncate text-[10px] text-muted-foreground">{t.title}</div>
                </div>
              </div>
              <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
                {t.quote}
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
