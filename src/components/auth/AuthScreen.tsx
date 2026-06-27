"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, Crown, Shield, BookOpen, GraduationCap,
  Mail, Lock, Eye, EyeOff, GraduationCap as Logo, CheckCircle2,
  TrendingUp, Sparkles, Users, Users2, AlertCircle, KeyRound, Timer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppStore } from "@/lib/store";
import type { Role } from "@/lib/store";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type AuthMode = "signin" | "signup" | "forgot" | "reset";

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
  {
    key: "parent",
    label: "Parent",
    icon: <Users2 className="h-4 w-4" />,
    desc: "Track your child's attendance, performance, homework, and fee status.",
    demo: { email: "rahul.mehta@parent.edu", password: "parent@123" },
    perk: "Daily child progress alerts",
    accent: "from-rose-500 to-pink-600",
  },
];

const sideStats = [
  { icon: <Users className="h-4 w-4" />, label: "18.4K", sublabel: "Active students" },
  { icon: <TrendingUp className="h-4 w-4" />, label: "₹4.82L", sublabel: "Monthly recurring revenue" },
  { icon: <Sparkles className="h-4 w-4" />, label: "99.2%", sublabel: "AI attendance accuracy" },
];

export function AuthScreen() {
  const initialRole = useAppStore((s) => s.role);
  const goLanding = useAppStore((s) => s.goLanding);
  const {
    loading: authLoading,
    signInWithEmail,
    signInWithGoogle,
    signUp: signUpUser,
    forgotPassword: resetRequest,
    resetPassword: resetPw,
    isSupabaseConfigured,
  } = useAuth();

  const [activeRole, setActiveRole] = useState<Role>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("sc-remembered-role");
      if (saved && ["founder", "admin", "teacher", "student", "parent"].includes(saved)) {
        return saved as Role;
      }
    }
    return initialRole ?? "founder";
  });
  const [mode, setMode] = useState<AuthMode>("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [resetOTP, setResetOTP] = useState(["", "", "", "", "", ""]);
  const [forgotEmail, setForgotEmail] = useState("");
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const current = roles.find((r) => r.key === activeRole)!;
  const loading = authLoading;

  // ── Sign In (email + password) ────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const email = (form.elements.namedItem("email") as HTMLInputElement)?.value;
    const password = (form.elements.namedItem("password") as HTMLInputElement)?.value;

    if (remember) localStorage.setItem("sc-remembered-role", activeRole);
    else localStorage.removeItem("sc-remembered-role");

    const { error } = await signInWithEmail(email, password, activeRole);
    if (error) {
      toast.error(error);
    } else {
      toast.success(`Welcome back! Signing in as ${current.label}...`);
    }
  };

  // ── Google OAuth ──────────────────────────────────────────
  const handleGoogleSignIn = async () => {
    toast.info("Opening Google sign-in...");
    const { error } = await signInWithGoogle(activeRole);
    if (error) toast.error(error);
  };

  // ── Sign Up ───────────────────────────────────────────────
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const fullName = (form.elements.namedItem("name") as HTMLInputElement)?.value;
    const email = (form.elements.namedItem("email") as HTMLInputElement)?.value;
    const password = (form.elements.namedItem("password") as HTMLInputElement)?.value;

    const { error, needsVerification } = await signUpUser(email, password, fullName, activeRole);
    if (error) {
      toast.error(error);
    } else if (needsVerification) {
      toast.success("Account created! Check your email for verification link.");
      setMode("signin");
    } else {
      toast.success(`Welcome to SnapClass AI! Signing in as ${current.label}...`);
    }
  };

  // ── Forgot Password ───────────────────────────────────────
  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const email = (form.elements.namedItem("forgot-email") as HTMLInputElement)?.value;
    setForgotEmail(email);

    const { error } = await resetRequest(email);
    if (error) {
      toast.error(error);
    } else {
      toast.success("Reset code sent to your email — check your inbox");
      setMode("reset");
    }
  };

  // ── Reset Password (OTP + new password) ───────────────────
  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const newPassword = (form.elements.namedItem("new-password") as HTMLInputElement)?.value;
    const otp = resetOTP.join("");

    const { error } = await resetPw(forgotEmail, otp, newPassword);
    if (error) {
      toast.error(error);
    } else {
      toast.success("Password reset successfully! Please sign in.");
      setMode("signin");
    }
  };

  const handleOTPChange = (i: number, v: string) => {
    if (!/^\d?$/.test(v)) return;
    const next = [...resetOTP];
    next[i] = v;
    setResetOTP(next);
    if (v && i < 5) otpRefs.current[i + 1]?.focus();
  };

  const handleOTPKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !resetOTP[i] && i > 0) {
      otpRefs.current[i - 1]?.focus();
    }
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
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient">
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
                {mode === "signin" && "Welcome back"}
                {mode === "signup" && "Create your account"}
                {mode === "forgot" && "Reset your password"}
                {mode === "reset" && "Verify it's you"}
              </h1>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {mode === "signin" && "Sign in to your SnapClass AI dashboard"}
                {mode === "signup" && "Start your 14-day free trial — no credit card required"}
                {mode === "forgot" && "Enter your email and we'll send a 6-digit reset code"}
                {mode === "reset" && "We sent a 6-digit code to your email. Enter it below."}
              </p>
            </motion.div>

            {/* Role tabs (hide on forgot/reset) */}
            {(mode === "signin" || mode === "signup") && (
              <div className="mt-6 grid grid-cols-5 gap-1.5">
                {roles.map((r) => (
                  <button
                    key={r.key}
                    onClick={() => setActiveRole(r.key)}
                    className={cn(
                      "group relative flex flex-col items-center gap-1.5 rounded-xl border px-1.5 py-2.5 transition-all",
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
                      "text-[10px] font-medium",
                      activeRole === r.key ? "text-foreground" : "text-muted-foreground"
                    )}>
                      {r.label}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* Perk chip (only signin/signup) */}
            {(mode === "signin" || mode === "signup") && (
              <motion.div
                key={activeRole + "perk"}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-4 flex items-start gap-2 rounded-lg border border-border bg-accent/40 px-3 py-2"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                <span className="text-xs text-foreground/90">
                  <span className="font-medium">{current.perk}</span> — {current.desc}
                </span>
              </motion.div>
            )}

            {/* Forgot password form */}
            {mode === "forgot" && (
              <form onSubmit={handleForgot} className="mt-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="forgot-email">Email address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="forgot-email"
                      type="email"
                      defaultValue={current.demo.email}
                      placeholder="you@institute.edu"
                      className="pl-10"
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>
                <Button type="submit" variant="gradient" size="lg" disabled={loading} className="w-full">
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      Sending reset code...
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4" />
                      Send reset code
                    </>
                  )}
                </Button>
                <button
                  type="button"
                  onClick={() => setMode("signin")}
                  className="w-full text-center text-xs text-muted-foreground hover:text-foreground"
                >
                  ← Back to sign in
                </button>
              </form>
            )}

            {/* Reset OTP + new password form */}
            {mode === "reset" && (
              <form onSubmit={handleReset} className="mt-6 space-y-5">
                <div className="space-y-2">
                  <Label>6-digit reset code</Label>
                  <div className="flex gap-2 justify-between">
                    {resetOTP.map((d, i) => (
                      <input
                        key={i}
                        ref={(el) => { otpRefs.current[i] = el; }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={d}
                        onChange={(e) => handleOTPChange(i, e.target.value)}
                        onKeyDown={(e) => handleOTPKeyDown(i, e)}
                        className="h-12 w-12 rounded-lg border border-border bg-card text-center text-lg font-semibold tabular-nums focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <Timer className="h-3 w-3" /> Code expires in 9:47
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password">New password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="new-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="At least 8 characters"
                      className="pl-10 pr-10"
                      autoComplete="new-password"
                      required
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
                  <PasswordStrengthMeter password={resetOTP.join("") + "demo"} />
                </div>
                <Button type="submit" variant="gradient" size="lg" disabled={loading} className="w-full">
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      Resetting...
                    </>
                  ) : (
                    <>
                      <KeyRound className="h-4 w-4" />
                      Reset password
                    </>
                  )}
                </Button>
                <button
                  type="button"
                  onClick={() => setMode("signin")}
                  className="w-full text-center text-xs text-muted-foreground hover:text-foreground"
                >
                  ← Back to sign in
                </button>
              </form>
            )}

            {/* Sign in / Sign up form */}
            {(mode === "signin" || mode === "signup") && (
              <>
                {/* Google button */}
                <div className="mt-6">
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={handleGoogleSignIn}
                    disabled={loading}
                    className="w-full"
                  >
                    <GoogleIcon />
                    Continue with Google
                  </Button>
                </div>

                {/* Divider */}
                <div className="my-4 flex items-center gap-3">
                  <div className="h-px flex-1 bg-border" />
                  <span className="text-[11px] uppercase tracking-wider text-muted-foreground">or</span>
                  <div className="h-px flex-1 bg-border" />
                </div>

                <form onSubmit={mode === "signup" ? handleSignUp : handleSubmit} className="space-y-4">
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
                          onClick={() => setMode("forgot")}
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
                    <PasswordStrengthMeter password={current.demo.password} />
                  )}

                  {mode === "signin" && (
                    <label className="flex items-center gap-2 text-xs text-muted-foreground">
                      <input
                        type="checkbox"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                        className="h-4 w-4 rounded border-border accent-primary"
                      />
                      Remember me on this device
                    </label>
                  )}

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
                        <a href="#" onClick={(e) => { e.preventDefault(); toast.info("Terms of Service — coming soon"); }} className="font-medium text-primary hover:underline">Terms</a> and{" "}
                        <a href="#" onClick={(e) => { e.preventDefault(); toast.info("Privacy Policy — coming soon"); }} className="font-medium text-primary hover:underline">Privacy Policy</a>
                      </label>
                    </motion.div>
                  )}

                  <Button type="submit" variant="gradient" size="lg" disabled={loading} className="w-full">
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
              </>
            )}
          </div>
        </div>

        {/* Bottom footer */}
        <p className="text-center text-xs text-muted-foreground">
          Protected by reCAPTCHA • SOC 2 Type II • Row-level security
        </p>
      </div>

      {/* Right side — visual panel */}
      <div className="relative hidden w-[44%] overflow-hidden bg-gradient-to-br from-indigo-700 via-violet-800 to-zinc-900 lg:block">
        {/* Decorative grid */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }} />

        {/* Glow orbs */}
        <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 bottom-10 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl" />

        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          {/* Top brand */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-300 pulse-dot" />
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
                <div className="text-violet-300">{s.icon}</div>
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
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-400 text-xs font-semibold text-violet-900">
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

// ─────────────────────────────────────────────────────────────
// Google icon (proper multi-color G)
// ─────────────────────────────────────────────────────────────
function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Password strength meter
// ─────────────────────────────────────────────────────────────
function PasswordStrengthMeter({ password }: { password: string }) {
  const score = Math.min(4, Math.floor(password.length / 3));
  const labels = ["Too short", "Weak", "Fair", "Good", "Strong"];
  const colors = [
    "bg-rose-500",
    "bg-rose-500",
    "bg-amber-500",
    "bg-sky-500",
    "bg-emerald-500",
  ];
  const tips = password.length < 8 ? (
    <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400">
      <AlertCircle className="h-3 w-3" /> Use 8+ characters with mix of letters, numbers, symbols
    </span>
  ) : (
    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
      <CheckCircle2 className="h-3 w-3" /> Strong password
    </span>
  );

  return (
    <div className="space-y-1.5">
      <div className="flex gap-1">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={cn(
              "h-1 flex-1 rounded-full transition-all",
              i < score ? colors[score] : "bg-muted"
            )}
          />
        ))}
      </div>
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-muted-foreground">{labels[score]}</span>
        {tips}
      </div>
    </div>
  );
}
