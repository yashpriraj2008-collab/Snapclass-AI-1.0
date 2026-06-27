"use client";

import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { LandingPage } from "@/components/landing/LandingPage";
import { AuthScreen } from "@/components/auth/AuthScreen";
import { DashboardRouter } from "@/components/dashboard/DashboardRouter";
import { ContactPage } from "@/components/landing/ContactPage";

export default function Home() {
  const view = useAppStore((s) => s.view);

  // Sync theme class on mount
  useEffect(() => {
    const saved = localStorage.getItem("sc-theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      useAppStore.setState({ theme: "dark" });
    }
  }, []);

  // Scroll to top on view change
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [view]);

  // Also sync theme whenever it changes
  const theme = useAppStore((s) => s.theme);
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", theme === "dark");
      localStorage.setItem("sc-theme", theme);
    }
  }, [theme]);

  return (
    <AnimatePresence mode="wait">
      {view === "landing" && <LandingPage key="landing" />}
      {view === "auth" && <AuthScreen key="auth" />}
      {view === "dashboard" && <DashboardRouter key="dashboard" />}
      {view === "contact" && <ContactPage key="contact" />}
    </AnimatePresence>
  );
}
