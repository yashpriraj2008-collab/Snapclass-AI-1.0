"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Track element visibility via IntersectionObserver.
 * Use for lazy-mounting heavy components (charts, embeds, below-the-fold widgets).
 *
 * @example
 * const { ref, isVisible } = useInView({ rootMargin: "100px" });
 * return <div ref={ref}>{isVisible ? <HeavyChart /> : <Skeleton />}</div>;
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(options?: {
  rootMargin?: string;
  threshold?: number | number[];
  once?: boolean;
}): { ref: React.RefObject<T | null>; isVisible: boolean } {
  const ref = useRef<T>(null);
  // SSR-safe lazy initial: assume not visible on server, becomes visible on client mount
  const [isVisible, setIsVisible] = useState(false);
  const { rootMargin = "100px", threshold = 0.1, once = true } = options ?? {};
  const seen = useRef(false);

  useEffect(() => {
    if (!ref.current) return;
    // SSR environments without IntersectionObserver — show immediately
    if (typeof IntersectionObserver === "undefined") {
      seen.current = true;
      // Queue microtask so it doesn't run synchronously in effect
      queueMicrotask(() => setIsVisible(true));
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) seen.current = true;
        } else if (!once && !seen.current) {
          setIsVisible(false);
        }
      },
      { rootMargin, threshold }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [rootMargin, threshold, once]);

  return { ref, isVisible };
}
