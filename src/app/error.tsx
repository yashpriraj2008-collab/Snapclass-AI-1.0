"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw, Home, Bug } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // In production, send this to Sentry / LogRocket / Datadog
    console.error("[SnapClass AI] Runtime error captured:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md rounded-3xl border border-border bg-card p-8 text-center shadow-lift"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-600">
          <AlertTriangle className="h-7 w-7" />
        </div>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          An unexpected error occurred. Our team has been notified — please try
          again, or return home if the problem persists.
        </p>

        {process.env.NODE_ENV === "development" && (
          <details className="mt-4 rounded-lg border border-border bg-muted/40 p-3 text-left">
            <summary className="cursor-pointer text-xs font-medium text-muted-foreground">
              <Bug className="mr-1.5 inline h-3 w-3" />
              Error details (dev only)
            </summary>
            <pre className="mt-2 overflow-x-auto text-[11px] text-rose-600">
              {error.message}
              {error.digest && `\nDigest: ${error.digest}`}
              {error.stack && `\n\n${error.stack}`}
            </pre>
          </details>
        )}

        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <Button onClick={reset} className="flex-1">
            <RefreshCw className="h-4 w-4" />
            Try again
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              window.location.href = "/";
            }}
            className="flex-1"
          >
            <Home className="h-4 w-4" />
            Go home
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
