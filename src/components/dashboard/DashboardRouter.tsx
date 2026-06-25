"use client";

import dynamic from "next/dynamic";
import { useAppStore } from "@/lib/store";
import { DashboardShell } from "./DashboardShell";

// Lazy-load dashboard pages — only the active role's bundle is downloaded.
// Suspense fallback renders the loading.tsx-style spinner automatically.
const FounderDashboard = dynamic(() => import("./founder/FounderDashboard").then(m => ({ default: m.FounderDashboard })), {
  loading: () => <DashboardLoading />,
  ssr: false, // Dashboards are client-only (no SEO benefit, faster initial load)
});
const AdminDashboard = dynamic(() => import("./admin/AdminDashboard").then(m => ({ default: m.AdminDashboard })), {
  loading: () => <DashboardLoading />,
  ssr: false,
});
const TeacherDashboard = dynamic(() => import("./teacher/TeacherDashboard").then(m => ({ default: m.TeacherDashboard })), {
  loading: () => <DashboardLoading />,
  ssr: false,
});
const StudentDashboard = dynamic(() => import("./student/StudentDashboard").then(m => ({ default: m.StudentDashboard })), {
  loading: () => <DashboardLoading />,
  ssr: false,
});
const ParentDashboard = dynamic(() => import("./shared/ExtraPages").then(m => ({ default: m.ParentDashboard })), {
  loading: () => <DashboardLoading />,
  ssr: false,
});

function DashboardLoading() {
  return (
    <div className="space-y-4">
      <div className="h-8 w-48 rounded-lg shimmer" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-28 rounded-2xl shimmer" />
        ))}
      </div>
      <div className="h-72 rounded-2xl shimmer" />
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="h-64 rounded-2xl shimmer" />
        <div className="h-64 rounded-2xl shimmer" />
      </div>
    </div>
  );
}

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

export { DashboardRouter as DashboardShell };
