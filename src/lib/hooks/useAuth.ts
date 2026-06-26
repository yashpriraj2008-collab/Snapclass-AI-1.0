"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useAppStore } from "@/lib/store";
import type { Role } from "@/lib/store";
import type { User } from "@supabase/supabase-js";

interface AuthUser {
  id: string;
  email: string;
  full_name?: string;
  role: Role;
  institute_id?: string;
  avatar_color?: string;
}

/**
 * Client-side auth hook.
 * Wraps Supabase browser client with Zustand store integration.
 * Falls back to mock auth when Supabase is not configured (dev mode).
 */
export function useAuth() {
  const [loading, setLoading] = useState(false);
  const { goDashboard, setUser, logout } = useAppStore();

  // Check if Supabase is configured
  const isSupabaseConfigured = !!supabase;

  // Listen for auth state changes
  useEffect(() => {
    const sb = supabase;
    if (!sb) return;

    const { data: { subscription } } = sb.auth.onAuthStateChange(
      async (event, session) => {
        if (event === "SIGNED_IN" && session?.user) {
          // Fetch user profile
          const { data: profile } = await sb
            .from("user_profiles")
            .select("*")
            .eq("user_id", session.user.id)
            .single();

          if (profile) {
            setUser({
              name: profile.full_name ?? session.user.email ?? "User",
              email: profile.email,
              role: profile.role as Role,
              avatarColor: profile.avatar_color ?? "oklch(0.55 0.22 277)",
              institute: profile.institute_id,
            });
            goDashboard(profile.role as Role, "overview");
          }
        } else if (event === "SIGNED_OUT") {
          logout();
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [goDashboard, setUser, logout]);

  // ── Email + Password Login ────────────────────────────────
  const signInWithEmail = useCallback(async (
    email: string,
    password: string,
    role: Role
  ): Promise<{ error?: string }> => {
    setLoading(true);
    try {
      if (!supabase) {
        // Dev fallback — mock auth (no real Supabase)
        await new Promise(r => setTimeout(r, 800));
        const roleUserMap: Record<Role, { name: string; email: string; avatarColor: string }> = {
          founder: { name: "Yash Praj", email, avatarColor: "oklch(0.75 0.16 75)" },
          admin: { name: "Priya Admin", email, avatarColor: "oklch(0.55 0.22 277)" },
          teacher: { name: "Dr. Anil Sharma", email, avatarColor: "oklch(0.60 0.24 296)" },
          student: { name: "Aarav Mehta", email, avatarColor: "oklch(0.55 0.13 230)" },
          parent: { name: "Rahul Mehta", email, avatarColor: "oklch(0.58 0.21 25)" },
        };
        const u = roleUserMap[role];
        setUser({ name: u.name, email: u.email, role, avatarColor: u.avatarColor });
        goDashboard(role, "overview");
        return {};
      }

      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { error: error.message };

      // Fetch profile
      if (data.user) {
        const { data: profile } = await supabase
          .from("user_profiles")
          .select("*")
          .eq("user_id", data.user.id)
          .single();

        if (profile) {
          setUser({
            name: profile.full_name ?? email,
            email: profile.email,
            role: profile.role as Role,
            avatarColor: profile.avatar_color ?? "oklch(0.55 0.22 277)",
            institute: profile.institute_id,
          });
          goDashboard(profile.role as Role, "overview");
        }
      }

      return {};
    } catch (err) {
      return { error: err instanceof Error ? err.message : "Login failed" };
    } finally {
      setLoading(false);
    }
  }, [goDashboard, setUser]);

  // ── Google OAuth ──────────────────────────────────────────
  const signInWithGoogle = useCallback(async (role: Role): Promise<{ error?: string }> => {
    setLoading(true);
    try {
      if (!supabase) {
        // Dev fallback — mock Google auth
        await new Promise(r => setTimeout(r, 1000));
        const roleUserMap: Record<Role, { name: string; email: string; avatarColor: string }> = {
          founder: { name: "Yash Praj", email: "founder@snapclass.ai", avatarColor: "oklch(0.75 0.16 75)" },
          admin: { name: "Priya Admin", email: "admin@sunrise.edu", avatarColor: "oklch(0.55 0.22 277)" },
          teacher: { name: "Dr. Anil Sharma", email: "anil.sharma@sunrise.edu", avatarColor: "oklch(0.60 0.24 296)" },
          student: { name: "Aarav Mehta", email: "aarav.mehta@student.edu", avatarColor: "oklch(0.55 0.13 230)" },
          parent: { name: "Rahul Mehta", email: "rahul.mehta@parent.edu", avatarColor: "oklch(0.58 0.21 25)" },
        };
        const u = roleUserMap[role];
        setUser({ name: u.name, email: u.email, role, avatarColor: u.avatarColor });
        goDashboard(role, "overview");
        return {};
      }

      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?role=${role}`,
        },
      });
      if (error) return { error: error.message };
      return {};
    } catch (err) {
      return { error: err instanceof Error ? err.message : "Google login failed" };
    } finally {
      setLoading(false);
    }
  }, [goDashboard, setUser]);

  // ── Sign Up ───────────────────────────────────────────────
  const signUp = useCallback(async (
    email: string,
    password: string,
    fullName: string,
    role: Role
  ): Promise<{ error?: string; needsVerification?: boolean }> => {
    setLoading(true);
    try {
      if (!supabase) {
        // Dev fallback — mock signup
        await new Promise(r => setTimeout(r, 1000));
        return { needsVerification: true };
      }

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, role },
        },
      });

      if (error) return { error: error.message };

      // If email confirmation required
      if (data.user && !data.session) {
        return { needsVerification: true };
      }

      return {};
    } catch (err) {
      return { error: err instanceof Error ? err.message : "Signup failed" };
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Forgot Password ───────────────────────────────────────
  const forgotPassword = useCallback(async (email: string): Promise<{ error?: string }> => {
    setLoading(true);
    try {
      if (!supabase) {
        // Dev fallback
        await new Promise(r => setTimeout(r, 800));
        return {};
      }

      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth?mode=reset`,
      });
      if (error) return { error: error.message };
      return {};
    } catch (err) {
      return { error: err instanceof Error ? err.message : "Reset failed" };
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Reset Password ────────────────────────────────────────
  const resetPassword = useCallback(async (
    email: string,
    otp: string,
    newPassword: string
  ): Promise<{ error?: string }> => {
    setLoading(true);
    try {
      if (!supabase) {
        await new Promise(r => setTimeout(r, 900));
        return {};
      }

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

      return {};
    } catch (err) {
      return { error: err instanceof Error ? err.message : "Reset failed" };
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Sign Out ──────────────────────────────────────────────
  const signOut = useCallback(async (): Promise<void> => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    logout();
  }, [logout]);

  // ── Sign Out Everywhere ───────────────────────────────────
  const signOutEverywhere = useCallback(async (): Promise<void> => {
    if (supabase) {
      await supabase.auth.signOut({ scope: "global" });
    }
    logout();
  }, [logout]);

  return {
    loading,
    isSupabaseConfigured,
    signInWithEmail,
    signInWithGoogle,
    signUp,
    forgotPassword,
    resetPassword,
    signOut,
    signOutEverywhere,
  };
}
