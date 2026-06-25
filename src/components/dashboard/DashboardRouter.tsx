"use client";

import { useAppStore } from "@/lib/store";
import { DashboardShell } from "./DashboardShell";
import { FounderDashboard } from "./founder/FounderDashboard";
import { AdminDashboard } from "./admin/AdminDashboard";
import { TeacherDashboard } from "./teacher/TeacherDashboard";
import { StudentDashboard } from "./student/StudentDashboard";
import { ParentDashboard } from "./shared/ExtraPages";

export function DashboardRouter() {
  const role = useAppStore((s) => s.role) ?? "founder";

  return (
    <DashboardShell>
      {role === "founder" && <FounderDashboard />}
      {role === "admin" && <AdminDashboard />}
      {role === "teacher" && <TeacherDashboard />}
      {role === "student" && <StudentDashboard />}
      {role === "parent" && <ParentDashboard />}
    </DashboardShell>
  );
}

// Re-export for page.tsx convenience
export { DashboardRouter as DashboardShell };
