"use client";

import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase/client";
import { useAppStore, type Role } from "@/lib/store";
import { toast } from "sonner";

interface AuthState {
  loading: boolean;
  user: null | { id: string; email: string };
  isSupabaseConfigured: boolean;
  signInWithEmail: (email: string, password: string, role: Role) => Promise<{ error: string | null }>;
  signInWithGoogle: (role: Role) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string, fullName: string, role: Role) => Promise<{ error: string | null; needsVerification: boolean }>;
  forgotPassword: (email: string) => Promise<{ error: string | null }>;
  resetPassword: (email: string, otp: string, newPassword: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  signOutEverywhere: () => Promise<void>;
}

// Check if Supabase is configured (non-placeholder URL)
const isConfigured = !!(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder")
);

if (!isConfigured && typeof window !== "undefined") {
  console.warn(
    "[Supabase] Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY. " +
    "Set these in .env to enable real auth + database. App will use demo mode."
  );
}

export function useAuth(): AuthState {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<AuthState["user"]>(null);

  const isSupabaseConfigured = isConfigured;

  useEffect(() => {
    if (!isConfigured) return; // Skip in demo mode

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser({ id: session.user.id, email: session.user.email ?? "" });
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session?.user) {
          setUser({ id: session.user.id, email: session.user.email ?? "" });
        } else {
          setUser(null);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  // ── Sign in with email ──
  const signInWithEmail = useCallback(async (email: string, password: string, role: Role) => {
    setLoading(true);
    try {
      if (!isConfigured) {
        // Demo mode — just navigate to dashboard
        await new Promise((r) => setTimeout(r, 800));
        useAppStore.getState().goDashboard(role, "overview");
        return { error: null };
      }

      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { error: error.message };

      // Fetch profile to verify role
      const { data: userData } = await supabase.auth.getUser();
      if (userData.user) {
        const { data: profile } = await supabase
          .from("user_profiles")
          .select("role")
          .eq("user_id", userData.user.id)
          .single();

        if (profile && profile.role !== role) {
          useAppStore.getState().goDashboard(profile.role as Role, "overview");
        } else {
          useAppStore.getState().goDashboard(role, "overview");
        }
      }

      return { error: null };
    } catch {
      return { error: "Failed to sign in" };
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Google OAuth ──
  const signInWithGoogle = useCallback(async (role: Role) => {
    if (!isConfigured) {
      toast.info("Google login requires Supabase. Using demo mode...");
      await new Promise((r) => setTimeout(r, 600));
      useAppStore.getState().goDashboard(role, "overview");
      return { error: null };
    }

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) return { error: error.message };
      return { error: null };
    } catch {
      return { error: "Google sign-in failed" };
    }
  }, []);

  // ── Sign up ──
  const signUp = useCallback(async (email: string, password: string, fullName: string, role: Role) => {
    setLoading(true);
    try {
      if (!isConfigured) {
        // Demo mode — just navigate to dashboard
        await new Promise((r) => setTimeout(r, 800));
        useAppStore.getState().goDashboard(role, "overview");
        return { error: null, needsVerification: false };
      }

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, role },
          emailRedirectTo: `${window.location.origin}/auth`,
        },
      });
      if (error) return { error: error.message, needsVerification: false };

      // Create user_profiles row
      if (data.user) {
        await supabase.from("user_profiles").upsert({
          user_id: data.user.id,
          email,
          full_name: fullName,
          role,
          status: "active",
        });
      }

      // Check if email verification is required
      const needsVerification = !data.session;
      if (!needsVerification) {
        useAppStore.getState().goDashboard(role, "overview");
      }

      return { error: null, needsVerification };
    } catch {
      return { error: "Failed to create account", needsVerification: false };
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Forgot password ──
  const forgotPassword = useCallback(async (email: string) => {
    if (!isConfigured) {
      await new Promise((r) => setTimeout(r, 600));
      return { error: null };
    }

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth?mode=reset`,
      });
      if (error) return { error: error.message };
      return { error: null };
    } catch {
      return { error: "Failed to send reset email" };
    }
  }, []);

  // ── Reset password ──
  const resetPassword = useCallback(async (email: string, otp: string, newPassword: string) => {
    setLoading(true);
    try {
      if (!isConfigured) {
        await new Promise((r) => setTimeout(r, 800));
        return { error: null };
      }

      const { error: verifyError } = await supabase.auth.verifyOtp({
        email,
        token: otp,
        type: "recovery",
      });
      if (verifyError) return { error: verifyError.message };

      const { error: updateError } = await supabase.auth.updateUser({ password: newPassword });
      if (updateError) return { error: updateError.message };

      return { error: null };
    } catch {
      return { error: "Failed to reset password" };
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Sign out ──
  const signOut = useCallback(async () => {
    if (isConfigured) {
      await supabase.auth.signOut();
    }
    useAppStore.getState().logout();
  }, []);

  // ── Sign out everywhere ──
  const signOutEverywhere = useCallback(async () => {
    if (isConfigured) {
      await supabase.auth.signOut({ scope: "global" });
    }
    useAppStore.getState().logout();
  }, []);

  return {
    loading,
    user,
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
