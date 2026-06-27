"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/shared";
import { faqs } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store";
import { ArrowRight, LifeBuoy } from "lucide-react";

export function FAQ() {
  const goAuth = useAppStore((s) => s.goAuth);
  const goContact = useAppStore((s) => s.goContact);

  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="FAQ"
          title="Answers to common questions"
          subtitle="Everything you need to know about SnapClass AI. Can't find the answer you're looking for? Talk to our team."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mt-12"
        >
          <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="overflow-hidden rounded-2xl border border-border bg-card px-5 shadow-soft transition-shadow data-[state=open]:shadow-lift"
              >
                <AccordionTrigger className="hover:no-underline py-5 text-left text-base font-medium">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card p-6 text-center shadow-soft sm:flex-row sm:text-left"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <LifeBuoy className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold">Still have questions?</h3>
            <p className="text-xs text-muted-foreground">Our team replies within 4 hours, Mon–Sat.</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => goContact()}>
            Contact sales
            <ArrowRight className="h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
