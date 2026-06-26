"use client";

import { useEffect } from "react";

/**
 * Web Vitals tracker — captures LCP, INP, CLS, FCP, TTFB
 * and sends to analytics endpoint (or Sentry/Datadog in production).
 *
 * Uses the standard Web Vitals library pattern; here we report to
 * console in dev and `/api/vitals` in production.
 */

type Vital = {
  name: "LCP" | "INP" | "CLS" | "FCP" | "TTFB";
  value: number;
  rating: "good" | "needs-improvement" | "poor";
  delta: number;
  id: string;
};

const RATINGS = {
  LCP: { good: 2500, poor: 4000 },
  INP: { good: 200, poor: 500 },
  CLS: { good: 100, poor: 250 }, // multiplied by 100
  FCP: { good: 1800, poor: 3000 },
  TTFB: { good: 800, poor: 1800 },
} as const;

function rate(name: Vital["name"], value: number): Vital["rating"] {
  const r = RATINGS[name];
  if (value <= r.good) return "good";
  if (value <= r.poor) return "needs-improvement";
  return "poor";
}

export function useWebVitals() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Use PerformanceObserver to capture LCP + CLS + INP
    const sendVital = (v: Vital) => {
      // In production, post to /api/vitals
      if (process.env.NODE_ENV === "production") {
        const blob = new Blob([JSON.stringify(v)], { type: "application/json" });
        if (navigator.sendBeacon) navigator.sendBeacon("/api/vitals", blob);
        else fetch("/api/vitals", { method: "POST", body: blob, keepalive: true }).catch(() => {});
      }
      // Always log in dev
      if (process.env.NODE_ENV !== "production") {
        const color = v.rating === "good" ? "#10b981" : v.rating === "poor" ? "#ef4444" : "#f59e0b";
        console.log(`%c[Web Vital] ${v.name}: ${v.value.toFixed(0)} (${v.rating})`, `color:${color};font-weight:600`);
      }
    };

    // LCP (Largest Contentful Paint)
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const last = entries[entries.length - 1] as PerformanceEntry & { id: string };
      if (last) {
        const value = last.startTime;
        sendVital({ name: "LCP", value, rating: rate("LCP", value), delta: value, id: last.id });
      }
    });
    try { lcpObserver.observe({ type: "largest-contentful-paint", buffered: true }); } catch {}

    // CLS (Cumulative Layout Shift) — accumulated
    let clsValue = 0;
    const clsObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const layoutEntry = entry as PerformanceEntry & { hadRecentInput: boolean; value: number };
        if (!layoutEntry.hadRecentInput) {
          clsValue += layoutEntry.value;
        }
      }
      const value = clsValue * 1000; // scale to 0-1000 range for rating
      sendVital({ name: "CLS", value: value / 10, rating: rate("CLS", value / 10), delta: value / 10, id: "cls" });
    });
    try { clsObserver.observe({ type: "layout-shift", buffered: true }); } catch {}

    // INP (Interaction to Next Paint) — use 'event' type, take worst
    let worstINP = 0;
    const inpObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const duration = (entry as PerformanceEntry & { duration: number }).duration;
        if (duration > worstINP) worstINP = duration;
      }
      if (worstINP > 0) {
        sendVital({ name: "INP", value: worstINP, rating: rate("INP", worstINP), delta: worstINP, id: "inp" });
      }
    });
    try { inpObserver.observe({ type: "event", buffered: true }); } catch {}

    // FCP (First Contentful Paint)
    const fcpObserver = new PerformanceObserver((list) => {
      const entry = list.getEntries()[0] as PerformanceEntry & { id: string };
      if (entry) {
        const value = entry.startTime;
        sendVital({ name: "FCP", value, rating: rate("FCP", value), delta: value, id: entry.id });
      }
    });
    try { fcpObserver.observe({ type: "paint", buffered: true }); } catch {}

    // TTFB (Time to First Byte)
    const navEntries = performance.getEntriesByType("navigation");
    if (navEntries.length > 0) {
      const nav = navEntries[0] as PerformanceNavigationTiming;
      const value = nav.responseStart - nav.requestStart;
      sendVital({ name: "TTFB", value, rating: rate("TTFB", value), delta: value, id: "ttfb" });
    }

    return () => {
      lcpObserver.disconnect();
      clsObserver.disconnect();
      inpObserver.disconnect();
      fcpObserver.disconnect();
    };
  }, []);
}
