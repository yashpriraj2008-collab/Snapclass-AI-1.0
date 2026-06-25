"use client";

/**
 * Accessibility: skip-to-content link visible only when focused via keyboard.
 * Renders before any other content so screen readers / tab users can jump past nav.
 */
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only z-[100] rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:shadow-lift"
    >
      Skip to content
    </a>
  );
}
