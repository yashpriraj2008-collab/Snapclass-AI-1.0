"use client";

import { useWebVitals } from "@/lib/hooks/useWebVitals";

/**
 * Client-side performance monitoring.
 * Renders nothing — just hooks into Web Vitals API.
 */
export function PerformanceMonitor() {
  useWebVitals();
  return null;
}
