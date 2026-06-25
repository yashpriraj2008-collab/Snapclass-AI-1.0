"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[SnapClass AI] Global error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, -apple-system, sans-serif" }}>
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#0a0a0a",
            color: "#fafafa",
            padding: "1.5rem",
            textAlign: "center",
          }}
        >
          <div style={{ maxWidth: "28rem" }}>
            <h1 style={{ fontSize: "1.875rem", fontWeight: 600, marginBottom: "0.75rem" }}>
              Application error
            </h1>
            <p style={{ color: "#a3a3a3", fontSize: "0.875rem", marginBottom: "1.5rem" }}>
              A critical error occurred while loading SnapClass AI. Our team has been notified.
              Please try reloading the page.
            </p>
            <button
              onClick={reset}
              style={{
                background: "#10b981",
                color: "white",
                border: "none",
                borderRadius: "0.5rem",
                padding: "0.625rem 1.5rem",
                fontSize: "0.875rem",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              Reload application
            </button>
            {process.env.NODE_ENV === "development" && (
              <pre
                style={{
                  marginTop: "1.5rem",
                  padding: "1rem",
                  background: "#171717",
                  borderRadius: "0.5rem",
                  fontSize: "0.75rem",
                  color: "#f87171",
                  textAlign: "left",
                  overflow: "auto",
                }}
              >
                {error.message}
                {error.stack}
              </pre>
            )}
          </div>
        </div>
      </body>
    </html>
  );
}
