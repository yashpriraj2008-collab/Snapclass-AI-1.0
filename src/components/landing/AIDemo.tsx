"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, CheckCircle2, Scan, X, Clock, Cpu, Shield } from "lucide-react";
import { SectionHeading } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { attendanceRoster } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type ScanState = "idle" | "scanning" | "matched" | "complete";

export function AIDemo() {
  const [scanState, setScanState] = useState<ScanState>("idle");
  const [matchedCount, setMatchedCount] = useState(0);
  const [presentList, setPresentList] = useState<string[]>([]);
  const [clock, setClock] = useState<string>(""); // empty on SSR, fills on client mount
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Tick the clock only after mount — avoids SSR/CSR hydration mismatch
  useEffect(() => {
    const update = () =>
      setClock(new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }));
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  const total = attendanceRoster.filter((r) => r.status !== "absent").length;

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const startScan = () => {
    if (scanState === "scanning") return;
    clearTimer();
    setScanState("scanning");
    setPresentList([]);
    setMatchedCount(0);

    const presentRoster = attendanceRoster.filter((r) => r.status !== "absent");
    let idx = 0;

    const tick = () => {
      if (idx >= presentRoster.length) {
        setScanState("complete");
        timerRef.current = null;
        return;
      }
      const r = presentRoster[idx];
      setPresentList((p) => [...p, r.name]);
      setMatchedCount((c) => c + 1);
      setScanState("matched");
      idx++;

      timerRef.current = setTimeout(() => {
        setScanState("scanning");
        timerRef.current = setTimeout(tick, 500);
      }, 350);
    };

    timerRef.current = setTimeout(tick, 700);
  };

  const reset = () => {
    clearTimer();
    setScanState("idle");
    setPresentList([]);
    setMatchedCount(0);
  };

  useEffect(() => () => clearTimer(), []);

  const liveCount = presentList.length;

  return (
    <section id="ai-demo" className="relative overflow-hidden py-20 sm:py-28">
      {/* Glow background */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[40rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="AI Attendance"
          title="Watch faces match in real-time"
          subtitle="Students walk into class. The camera sees them. Attendance marks itself — 99.2% accuracy, sub-second latency, on-device processing for privacy."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Camera viewport */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-lift">
              {/* Top status bar */}
              <div className="flex items-center justify-between border-b border-border bg-background/60 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <Camera className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Camera — Room 204</span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    {clock || "--:--"}
                  </span>
                  {scanState === "scanning" && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2 py-0.5 font-medium text-amber-700 dark:text-amber-400"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500 pulse-dot" />
                      Scanning
                    </motion.span>
                  )}
                  {scanState === "complete" && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2 py-0.5 font-medium text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" />
                      Complete
                    </span>
                  )}
                </div>
              </div>

              {/* Camera viewfinder */}
              <div className="relative aspect-video bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
                {/* Grid overlay */}
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }} />

                {/* Face bounding boxes (animated) */}
                <AnimatePresence>
                  {(scanState === "scanning" || scanState === "matched") && (
                    <>
                      <FaceBox x="18%" y="22%" label="Aarav M." confidence={99.2} matched={scanState === "matched"} />
                      <FaceBox x="48%" y="28%" label="Diya S." confidence={98.7} matched={scanState === "matched"} delay={0.1} />
                      <FaceBox x="72%" y="20%" label="Arjun R." confidence={97.4} matched={scanState === "matched"} delay={0.2} />
                      <FaceBox x="28%" y="58%" label="Kabir S." confidence={98.9} matched={scanState === "matched"} delay={0.3} />
                      <FaceBox x="62%" y="62%" label="Aanya K." confidence={97.8} matched={scanState === "matched"} delay={0.4} />
                    </>
                  )}
                </AnimatePresence>

                {/* Idle state */}
                {scanState === "idle" && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/20 backdrop-blur"
                    >
                      <Scan className="h-8 w-8 text-primary" />
                    </motion.div>
                    <p className="mt-4 text-sm font-medium text-white/80">
                      Ready to scan
                    </p>
                    <p className="mt-1 text-xs text-white/50">
                      Click Start to simulate AI face detection
                    </p>
                  </div>
                )}

                {/* Complete state */}
                {scanState === "complete" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 flex items-center justify-center bg-emerald-500/10 backdrop-blur-sm"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 380, damping: 20 }}
                      className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-white shadow-glow"
                    >
                      <CheckCircle2 className="h-10 w-10" />
                    </motion.div>
                  </motion.div>
                )}

                {/* Scanline */}
                {scanState === "scanning" && (
                  <motion.div
                    initial={{ top: 0 }}
                    animate={{ top: "100%" }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_10px_2px_var(--primary)]"
                  />
                )}

                {/* Live counter */}
                {(scanState === "scanning" || scanState === "matched" || scanState === "complete") && (
                  <div className="absolute left-4 top-4 rounded-lg border border-white/10 bg-black/40 px-3 py-1.5 backdrop-blur">
                    <div className="text-[10px] font-medium uppercase tracking-wider text-white/60">
                      Recognized
                    </div>
                    <div className="text-lg font-semibold tabular-nums text-white">
                      {liveCount}<span className="text-white/40">/{total}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between gap-2 border-t border-border bg-background/60 px-4 py-3">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Cpu className="h-3.5 w-3.5 text-primary" />
                    On-device
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Shield className="h-3.5 w-3.5 text-primary" />
                    Encrypted
                  </span>
                </div>
                <div className="flex gap-2">
                  {scanState !== "idle" && scanState !== "complete" && (
                    <Button variant="outline" size="sm" onClick={reset}>
                      <X className="h-3.5 w-3.5" />
                      Stop
                    </Button>
                  )}
                  {(scanState === "idle" || scanState === "complete") && (
                    <Button size="sm" onClick={startScan}>
                      <Camera className="h-3.5 w-3.5" />
                      {scanState === "complete" ? "Scan again" : "Start scan"}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Live roster */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-2xl border border-border bg-card shadow-soft">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div>
                  <h3 className="text-sm font-semibold">Live roster</h3>
                  <p className="text-xs text-muted-foreground">Class 12-A • Mathematics</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-semibold tabular-nums">
                    {liveCount}<span className="text-muted-foreground">/{total}</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground">present</div>
                </div>
              </div>

              <div className="flex-1 overflow-hidden">
                <div className="max-h-[420px] overflow-y-auto scrollbar-thin p-3">
                  {presentList.length === 0 ? (
                    <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center text-muted-foreground">
                      <Scan className="mb-3 h-8 w-8 text-muted-foreground/40" />
                      <p className="text-sm font-medium">No students recognized yet</p>
                      <p className="mt-1 text-xs">Press Start scan to begin</p>
                    </div>
                  ) : (
                    <ul className="space-y-1.5">
                      <AnimatePresence initial={false}>
                        {presentList.map((name, i) => (
                          <motion.li
                            key={`${name}-${i}`}
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 16 }}
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-2"
                          >
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/15 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                              {name.split(" ").map((n) => n[0]).join("")}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="truncate text-sm font-medium">{name}</div>
                              <div className="text-[11px] text-muted-foreground">
                                Confidence {(96 + (i % 4) * 0.9).toFixed(1)}%
                              </div>
                            </div>
                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>
                  )}
                </div>
              </div>

              {/* Footer summary */}
              <div className="border-t border-border bg-background/60 px-4 py-3">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <div className="text-sm font-semibold text-emerald-600">{liveCount}</div>
                    <div className="text-[10px] text-muted-foreground">Present</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-amber-600">0</div>
                    <div className="text-[10px] text-muted-foreground">Late</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-rose-600">{total - liveCount}</div>
                    <div className="text-[10px] text-muted-foreground">Absent</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FaceBox({
  x, y, label, confidence, matched, delay = 0,
}: {
  x: string; y: string; label: string; confidence: number; matched: boolean; delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.6 }}
      transition={{ duration: 0.3, delay }}
      className={cn(
        "absolute h-24 w-20 -translate-x-1/2 -translate-y-1/2 rounded-lg border-2",
        matched ? "border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.4)]" : "border-primary/70"
      )}
      style={{ left: x, top: y }}
    >
      {/* Corner accents */}
      <span className="absolute -left-0.5 -top-0.5 h-3 w-3 border-l-2 border-t-2 border-white" />
      <span className="absolute -right-0.5 -top-0.5 h-3 w-3 border-r-2 border-t-2 border-white" />
      <span className="absolute -left-0.5 -bottom-0.5 h-3 w-3 border-b-2 border-l-2 border-white" />
      <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 border-b-2 border-r-2 border-white" />

      {/* Label */}
      <div
        className={cn(
          "absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-semibold shadow-lg backdrop-blur",
          matched ? "bg-emerald-500 text-white" : "bg-primary text-primary-foreground"
        )}
      >
        {label} • {confidence}%
      </div>
    </motion.div>
  );
}
