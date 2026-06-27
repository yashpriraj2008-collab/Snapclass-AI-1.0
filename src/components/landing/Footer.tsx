"use client";

import { GraduationCap, Twitter, Github, Linkedin, Youtube, Mail } from "lucide-react";
import { useAppStore } from "@/lib/store";

// Static at module load — stable across SSR & CSR, no hydration mismatch
const CURRENT_YEAR = 2026;

const sections = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "AI Attendance", href: "#ai-demo" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
      { label: "Changelog", href: "#" },
    ],
  },
  {
    title: "Roles",
    links: [
      { label: "Founder Dashboard", href: "#", action: "founder" },
      { label: "Admin Portal", href: "#", action: "admin" },
      { label: "Teacher App", href: "#", action: "teacher" },
      { label: "Student Dashboard", href: "#", action: "student" },
      { label: "Parent Portal", href: "#", action: "parent" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#features" },
      { label: "Blog", href: "#", action: "contact" },
      { label: "Careers", href: "#", action: "contact" },
      { label: "Press kit", href: "#", action: "contact" },
      { label: "Contact", href: "#", action: "contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Security", href: "#" },
      { label: "DPA", href: "#" },
      { label: "GST", href: "#" },
    ],
  },
];

const socials = [
  { icon: <Twitter className="h-4 w-4" />, label: "Twitter" },
  { icon: <Linkedin className="h-4 w-4" />, label: "LinkedIn" },
  { icon: <Github className="h-4 w-4" />, label: "GitHub" },
  { icon: <Youtube className="h-4 w-4" />, label: "YouTube" },
  { icon: <Mail className="h-4 w-4" />, label: "Email" },
];

export function Footer() {
  const goAuth = useAppStore((s) => s.goAuth);

  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand block */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-sm font-semibold tracking-tight">
                  SnapClass<span className="text-primary"> AI</span>
                </div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  School OS
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The modern operating system for schools and coaching institutes.
              AI attendance, real-time dashboards, and multi-tenant billing — built in India.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {sections.map((sec) => (
              <div key={sec.title}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {sec.title}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {sec.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={(e) => {
                          const action = (link as { action?: string }).action;
                          if (action === "contact") {
                            e.preventDefault();
                            useAppStore.getState().goContact();
                          } else if (action) {
                            e.preventDefault();
                            goAuth(action as "founder" | "admin" | "teacher" | "student");
                          }
                        }}
                        className="text-sm text-foreground/80 transition-colors hover:text-primary"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {CURRENT_YEAR} SnapClass AI. All rights reserved. Made in India.
          </p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 pulse-dot" />
              All systems operational
            </span>
            <span className="text-border">•</span>
            <span>v2.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
