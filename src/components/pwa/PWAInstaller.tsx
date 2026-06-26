"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, X, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

type BIP = { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

export function PWAInstaller() {
  const [deferred, setDeferred] = useState<BIP | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in navigator)) return;
    // Only register service worker in production — in dev, it causes stale
    // content issues and interferes with HMR
    if (process.env.NODE_ENV !== "production") return;

    const register = async () => {
      try {
        await navigator.serviceWorker.register("/sw.js", { scope: "/" });
        console.info("[PWA] Service worker registered (production)");
      } catch (err) {
        console.warn("[PWA] SW registration failed:", err);
      }
    };
    register();

    const onBIP = (e: Event) => {
      e.preventDefault();
      setDeferred(e as unknown as BIP);
      const dismissed = localStorage.getItem("sc-pwa-dismissed");
      if (!dismissed) {
        setTimeout(() => setShow(true), 4000);
      }
    };
    window.addEventListener("beforeinstallprompt", onBIP);

    const onInstalled = () => {
      setShow(false);
      setDeferred(null);
      console.info("[PWA] Installed");
    };
    window.addEventListener("appinstalled", onInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", onBIP);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    await deferred.userChoice;
    setDeferred(null);
    setShow(false);
  };

  const dismiss = () => {
    setShow(false);
    localStorage.setItem("sc-pwa-dismissed", "1");
  };

  return (
    <AnimatePresence>
      {show && deferred && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.96 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 left-5 z-40 hidden w-[340px] max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-lift sm:block"
          role="dialog"
          aria-labelledby="pwa-install-title"
        >
          <button
            onClick={dismiss}
            className="absolute right-3 top-3 rounded-lg p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Dismiss install prompt"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h3 id="pwa-install-title" className="text-sm font-semibold">
                Install SnapClass AI
              </h3>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Add to your home screen for faster access and offline support.
              </p>
              <div className="mt-3 flex gap-2">
                <Button size="sm" onClick={install} className="h-8 text-xs">
                  <Download className="h-3.5 w-3.5" />
                  Install now
                </Button>
                <Button size="sm" variant="ghost" onClick={dismiss} className="h-8 text-xs">
                  Maybe later
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
