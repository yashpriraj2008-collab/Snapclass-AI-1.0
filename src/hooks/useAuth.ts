"use client";

import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase/client";
import { useAppStore, type Role } from "@/lib/store";

interface AuthState {
  loading: boolean;
  user: null | { id: string; email: string };
  isSupabaseConfigured: boolean;
  signInWithEmail: (email: string, password: string, role: Role) => Promise<{ error: string | null }>;
  signInWithGoogle: (role: Role) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string, fullName: string, role: Role) => Promise<{ error: string | null }>;
  forgotPassword: (email: string) => Promise<{ error: string | null }>;
  resetPassword: (email: string, otp: string, newPassword: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  signOutEverywhere: () => Promise<void>;
}

export function useAuth(): AuthState {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<AuthState["user"]>(null);

  const isSupabaseConfigured = !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  useEffect(() => {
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

  const signInWithEmail = useCallback(async (email: string, password: string, role: Role) => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { error: error.message };

      // Fetch profile to verify role
      const { data: profile } = await supabase
        .from("user_profiles")
        .select("role")
        .eq("user_id", (await supabase.auth.getUser()).data.user?.id)
        .single();

      if (profile && profile.role !== role) {
        // Role mismatch — still sign in but navigate to their actual role dashboard
        useAppStore.getState().goDashboard(profile.role as Role, "overview");
      } else {
        useAppStore.getState().goDashboard(role, "overview");
      }

      return { error: null };
    } catch {
      return { error: "Failed to sign in" };
    } finally {
      setLoading(false);
    }
  }, []);

  const signInWithGoogle = useCallback(async (_role: Role) => {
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

  const signUp = useCallback(async (email: string, password: string, fullName: string, role: Role) => {
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, role },
          emailRedirectTo: `${window.location.origin}/auth`,
        },
      });
      if (error) return { error: error.message };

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

      return { error: null };
    } catch {
      return { error: "Failed to create account" };
    } finally {
      setLoading(false);
    }
  }, []);

  const forgotPassword = useCallback(async (email: string) => {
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

  const resetPassword = useCallback(async (email: string, otp: string, newPassword: string) => {
    setLoading(true);
    try {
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

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    useAppStore.getState().logout();
  }, []);

  const signOutEverywhere = useCallback(async () => {
    await supabase.auth.signOut({ scope: "global" });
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
