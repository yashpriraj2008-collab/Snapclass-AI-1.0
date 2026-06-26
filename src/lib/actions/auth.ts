"use server";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { env } from "@/lib/env";
import { loginSchema, signupSchema, forgotPasswordSchema, resetPasswordSchema } from "@/lib/schemas";
import { z } from "zod";

type ActionResult = { error?: string; success?: boolean };

function getSupabase() {
  if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return null;
  }
  return createServerClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return [];
        },
        setAll() {},
      },
    }
  );
}

// ── Email + Password Login ──────────────────────────────────
export async function loginWithEmail(values: z.infer<typeof loginSchema>): Promise<ActionResult> {
  const validated = loginSchema.safeParse(values);
  if (!validated.success) {
    return { error: validated.error.issues[0]?.message ?? "Invalid input" };
  }

  const supabase = getSupabase();
  if (!supabase) {
    return { error: "Supabase not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env" };
  }

  const { error } = await supabase.auth.signInWithPassword({
    email: validated.data.email,
    password: validated.data.password,
  });

  if (error) return { error: error.message };
  return { success: true };
}

// ── Google OAuth Login ──────────────────────────────────────
export async function loginWithGoogle(role?: string): Promise<ActionResult> {
  const supabase = getSupabase();
  if (!supabase) return { error: "Supabase not configured" };

  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${env.NEXT_PUBLIC_SITE_URL}/auth/callback${role ? `?role=${role}` : ""}`,
    },
  });

  if (error) return { error: error.message };
  return { success: true };
}

// ── Sign Up ─────────────────────────────────────────────────
export async function signUp(values: z.infer<typeof signupSchema>): Promise<ActionResult> {
  const validated = signupSchema.safeParse(values);
  if (!validated.success) {
    return { error: validated.error.issues[0]?.message ?? "Invalid input" };
  }

  const supabase = getSupabase();
  if (!supabase) return { error: "Supabase not configured" };

  const { error } = await supabase.auth.signUp({
    email: validated.data.email,
    password: validated.data.password,
    options: {
      data: {
        full_name: validated.data.full_name,
        role: validated.data.role,
      },
    },
  });

  if (error) return { error: error.message };
  return { success: true };
}

// ── Forgot Password ─────────────────────────────────────────
export async function forgotPassword(email: string): Promise<ActionResult> {
  const validated = forgotPasswordSchema.safeParse({ email });
  if (!validated.success) return { error: "Invalid email" };

  const supabase = getSupabase();
  if (!supabase) return { error: "Supabase not configured" };

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${env.NEXT_PUBLIC_SITE_URL}/auth?mode=reset`,
  });

  if (error) return { error: error.message };
  return { success: true };
}

// ── Reset Password ──────────────────────────────────────────
export async function resetPassword(email: string, otp: string, newPassword: string): Promise<ActionResult> {
  const validated = resetPasswordSchema.safeParse({ otp, password: newPassword });
  if (!validated.success) {
    return { error: validated.error.issues[0]?.message ?? "Invalid input" };
  }

  const supabase = getSupabase();
  if (!supabase) return { error: "Supabase not configured" };

  const { error: otpError } = await supabase.auth.verifyOtp({
    email,
    token: otp,
    type: "recovery",
  });
  if (otpError) return { error: otpError.message };

  const { error: updateError } = await supabase.auth.updateUser({
    password: newPassword,
  });
  if (updateError) return { error: updateError.message };

  return { success: true };
}

// ── Sign Out ────────────────────────────────────────────────
export async function signOut(): Promise<ActionResult> {
  const supabase = getSupabase();
  if (!supabase) return { error: "Supabase not configured" };

  const { error } = await supabase.auth.signOut();
  if (error) return { error: error.message };
  return { success: true };
}

// ── Sign Out Everywhere ─────────────────────────────────────
export async function signOutEverywhere(): Promise<ActionResult> {
  const supabase = getSupabase();
  if (!supabase) return { error: "Supabase not configured" };

  const { error } = await supabase.auth.signOut({ scope: "global" });
  if (error) return { error: error.message };
  return { success: true };
}
