"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, ArrowRight, Crown, Shield, BookOpen, GraduationCap,
  Mail, Lock, Eye, EyeOff, GraduationCap as Logo, CheckCircle2,
  TrendingUp, Sparkles, Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppStore, type Role } from "@/lib/store";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const roles: {
  key: Role; label: string; icon: React.ReactNode; desc: string;
  demo: { email: string; password: string };
  perk: string;
  accent: string;
}[] = [
  {
    key: "founder",
    label: "Founder",
    icon: <Crown className="h-4 w-4" />,
    desc: "Run your EdTech empire with real-time MRR, churn, and growth analytics.",
    demo: { email: "founder@snapclass.ai", password: "founder@123" },
    perk: "Multi-tenant founder dashboard",
    accent: "from-amber-500 to-orange-600",
  },
  {
    key: "admin",
    label: "Admin",
    icon: <Shield className="h-4 w-4" />,
    desc: "Manage teachers, students, classes, and attendance for your institute.",
    demo: { email: "admin@sunrise.edu", password: "admin@123" },
    perk: "Institute-wide control",
    accent: "from-emerald-500 to-emerald-700",
  },
  {
    key: "teacher",
    label: "Teacher",
    icon: <BookOpen className="h-4 w-4" />,
    desc: "Today's classes, one-tap attendance, and pending tasks in one calm view.",
    demo: { email: "anil.sharma@sunrise.edu", password: "teacher@123" },
    perk: "AI attendance, hands-free",
    accent: "from-purple-500 to-purple-700",
  },
  {
    key: "student",
    label: "Student",
    icon: <GraduationCap className="h-4 w-4" />,
    desc: "Know your attendance, performance, and subject trends before report day.",
    demo: { email: "aarav.mehta@student.edu", password: "student@123" },
    perk: "Real-time absence alerts",
    accent: "from-sky-500 to-blue-600",
  },
];

const sideStats = [
  { icon: <Users className="h-4 w-4" />, label: "18.4K", sublabel: "Active students" },
  { icon: <TrendingUp className="h-4 w-4" />, label: "₹4.82L", sublabel: "Monthly recurring revenue" },
  { icon: <Sparkles className="h-4 w-4" />, label: "99.2%", sublabel: "AI attendance accuracy" },
];

export function AuthScreen() {
  const { role: initialRole, goLanding, goDashboard } = useAppStore();
  const [activeRole, setActiveRole] = useState<Role>(initialRole ?? "founder");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const current = roles.find((r) => r.key === activeRole)!;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success(`Welcome back! Signing in as ${current.label}...`);
      goDashboard(activeRole, "overview");
    }, 900);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="flex min-h-screen"
    >
      {/* Left side — form */}
      <div className="flex w-full flex-col px-4 py-6 sm:px-6 lg:flex-1 lg:px-12">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <button
            onClick={goLanding}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </button>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700">
              <Logo className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-semibold">
              SnapClass<span className="text-primary"> AI</span>
            </span>
          </div>
        </div>

        {/* Form card */}
        <div className="flex flex-1 items-center justify-center py-8">
          <div className="w-full max-w-md">
            {/* Heading */}
            <motion.div
              key={activeRole + mode}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {mode === "signin" ? "Welcome back" : "Create your account"}
              </h1>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {mode === "signin"
                  ? "Sign in to your SnapClass AI dashboard"
                  : "Start your 14-day free trial — no credit card required"}
              </p>
            </motion.div>

            {/* Role tabs */}
            <div className="mt-6 grid grid-cols-4 gap-2">
              {roles.map((r) => (
                <button
                  key={r.key}
                  onClick={() => setActiveRole(r.key)}
                  className={cn(
                    "group relative flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 transition-all",
                    activeRole === r.key
                      ? "border-primary bg-primary/5 shadow-soft"
                      : "border-border bg-card hover:border-foreground/20"
                  )}
                >
                  <div className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-lg transition-colors",
                    activeRole === r.key
                      ? `bg-gradient-to-br ${r.accent} text-white`
                      : "bg-muted text-muted-foreground"
                  )}>
                    {r.icon}
                  </div>
                  <span className={cn(
                    "text-[11px] font-medium",
                    activeRole === r.key ? "text-foreground" : "text-muted-foreground"
                  )}>
                    {r.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Perk chip */}
            <motion.div
              key={activeRole + "perk"}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 flex items-center gap-2 rounded-lg border border-border bg-accent/40 px-3 py-2"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-medium text-foreground/90">{current.perk}</span>
              <span className="text-xs text-muted-foreground">— {current.desc}</span>
            </motion.div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {mode === "signup" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-2"
                >
                  <Label htmlFor="name">Full name</Label>
                  <Input id="name" placeholder="Dr. Anil Sharma" autoComplete="name" />
                </motion.div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    defaultValue={current.demo.email}
                    placeholder="you@institute.edu"
                    className="pl-10"
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  {mode === "signin" && (
                    <button
                      type="button"
                      className="text-xs font-medium text-primary hover:underline"
                      onClick={() => toast.info("Password reset link sent to your email")}
                    >
                      Forgot?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    defaultValue={current.demo.password}
                    placeholder="••••••••"
                    className="pl-10 pr-10"
                    autoComplete={mode === "signin" ? "current-password" : "new-password"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {mode === "signup" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="flex items-start gap-2"
                >
                  <input
                    type="checkbox"
                    id="terms"
                    required
                    className="mt-0.5 h-4 w-4 rounded border-border accent-primary"
                  />
                  <label htmlFor="terms" className="text-xs text-muted-foreground">
                    I agree to the{" "}
                    <a href="#" className="font-medium text-primary hover:underline">Terms</a> and{" "}
                    <a href="#" className="font-medium text-primary hover:underline">Privacy Policy</a>
                  </label>
                </motion.div>
              )}

              <Button type="submit" size="lg" disabled={loading} className="w-full">
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    {mode === "signin" ? "Signing in..." : "Creating account..."}
                  </>
                ) : (
                  <>
                    {mode === "signin" ? "Sign in" : "Create account"}
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>

              {/* Demo hint */}
              <button
                type="button"
                onClick={() => toast.info(`Demo ${current.label}: ${current.demo.email} / ${current.demo.password}`)}
                className="w-full text-center text-xs text-muted-foreground hover:text-foreground"
              >
                Demo {current.label.toLowerCase()} credentials pre-filled — click to view
              </button>
            </form>

            {/* Mode toggle */}
            <p className="mt-6 text-center text-sm text-muted-foreground">
              {mode === "signin" ? "New to SnapClass AI?" : "Already have an account?"}{" "}
              <button
                onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
                className="font-medium text-primary hover:underline"
              >
                {mode === "signin" ? "Create an account" : "Sign in"}
              </button>
            </p>
          </div>
        </div>

        {/* Bottom footer */}
        <p className="text-center text-xs text-muted-foreground">
          Protected by reCAPTCHA • SOC 2 Type II • Row-level security
        </p>
      </div>

      {/* Right side — visual panel */}
      <div className="relative hidden w-[44%] overflow-hidden bg-gradient-to-br from-emerald-700 via-emerald-800 to-zinc-900 lg:block">
        {/* Decorative grid */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }} />

        {/* Glow orbs */}
        <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 bottom-10 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />

        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          {/* Top brand */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 pulse-dot" />
              Trusted by 142+ institutes
            </div>
            <h2 className="mt-8 text-balance text-4xl font-semibold leading-tight tracking-tight">
              The operating system for modern education.
            </h2>
            <p className="mt-3 max-w-md text-white/70">
              AI face-recognition attendance, real-time dashboards, multi-tenant billing,
              and role-specific experiences — all in one premium platform.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {sideStats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <div className="text-emerald-300">{s.icon}</div>
                <div className="mt-2 text-2xl font-semibold tabular-nums">{s.label}</div>
                <div className="text-xs text-white/60">{s.sublabel}</div>
              </div>
            ))}
          </div>

          {/* Testimonial mini */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="h-3 w-3 fill-amber-300 text-amber-300" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.539 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="mt-3 text-sm text-white/80">
              &ldquo;SnapClass AI replaced three different tools for us. The face-recognition
              attendance alone saves 6 hours per teacher per week.&rdquo;
            </p>
            <div className="mt-3 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-400 text-xs font-semibold text-emerald-900">
                AM
              </div>
              <div>
                <div className="text-xs font-semibold">Dr. Anjali Mehta</div>
                <div className="text-[10px] text-white/60">Principal, Sunrise Academy</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
