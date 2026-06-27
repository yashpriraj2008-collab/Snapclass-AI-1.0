import { create } from "zustand";

export type Role = "founder" | "admin" | "teacher" | "student" | "parent";
export type View =
  | "landing"
  | "auth"
  | "dashboard"
  | "contact";

export type FounderPage =
  | "overview"
  | "institutes"
  | "subscriptions"
  | "access-codes"
  | "payments"
  | "ai-usage"
  | "leads"
  | "reports"
  | "notifications"
  | "settings";

export type AdminPage =
  | "overview"
  | "teachers"
  | "students"
  | "classes"
  | "subjects"
  | "attendance"
  | "analytics"
  | "reports"
  | "billing"
  | "notifications"
  | "settings";

export type TeacherPage =
  | "overview"
  | "attendance"
  | "classes"
  | "students"
  | "homework"
  | "reports"
  | "notifications"
  | "settings";

export type StudentPage =
  | "overview"
  | "attendance"
  | "subjects"
  | "performance"
  | "timetable"
  | "homework"
  | "notices"
  | "ai-insights"
  | "faceid"
  | "settings";

export type ParentPage =
  | "overview"
  | "attendance"
  | "performance"
  | "homework"
  | "notices"
  | "fees"
  | "settings";

export type DashboardPage =
  | FounderPage
  | AdminPage
  | TeacherPage
  | StudentPage
  | ParentPage;

export interface SessionUser {
  name: string;
  email: string;
  role: Role;
  avatarColor: string;
  institute?: string;
}

interface AppState {
  // Navigation
  view: View;
  role: Role | null;
  dashboardPage: DashboardPage;

  // Session
  user: SessionUser | null;
  sessions: { id: string; device: string; location: string; lastActive: string; current: boolean }[];

  // UI
  sidebarCollapsed: boolean;
  mobileSidebarOpen: boolean;
  theme: "light" | "dark";

  // Actions
  goLanding: () => void;
  goAuth: (role?: Role) => void;
  goDashboard: (role: Role, page?: DashboardPage) => void;
  goContact: () => void;
  setDashboardPage: (page: DashboardPage) => void;
  toggleSidebar: () => void;
  setMobileSidebar: (open: boolean) => void;
  toggleTheme: () => void;
  setUser: (u: SessionUser) => void;
  revokeSession: (id: string) => void;
  revokeAllSessions: () => void;
  logout: () => void;
}

const demoSessions = [
  { id: "s1", device: "MacBook Pro • Chrome", location: "Mumbai, IN", lastActive: "Active now", current: true },
  { id: "s2", device: "iPhone 14 • Safari", location: "Mumbai, IN", lastActive: "2 hours ago", current: false },
  { id: "s3", device: "Windows PC • Edge", location: "Pune, IN", lastActive: "Yesterday", current: false },
];

const roleUserMap: Record<Role, SessionUser> = {
  founder: { name: "Yash Praj", email: "founder@snapclass.ai", role: "founder", avatarColor: "oklch(0.75 0.16 75)", institute: "SnapClass HQ" },
  admin: { name: "Priya Admin", email: "admin@sunrise.edu", role: "admin", avatarColor: "oklch(0.62 0.13 162)", institute: "Sunrise Academy" },
  teacher: { name: "Dr. Anil Sharma", email: "anil.sharma@sunrise.edu", role: "teacher", avatarColor: "oklch(0.65 0.18 280)", institute: "Sunrise Academy" },
  student: { name: "Aarav Mehta", email: "aarav.mehta@student.edu", role: "student", avatarColor: "oklch(0.55 0.13 230)", institute: "Sunrise Academy" },
  parent: { name: "Rahul Mehta", email: "rahul.mehta@parent.edu", role: "parent", avatarColor: "oklch(0.58 0.21 25)", institute: "Sunrise Academy" },
};

export const useAppStore = create<AppState>((set) => ({
  view: "landing",
  role: null,
  dashboardPage: "overview",
  user: null,
  sessions: demoSessions,
  sidebarCollapsed: false,
  mobileSidebarOpen: false,
  theme: "light",

  goLanding: () =>
    set({ view: "landing", role: null, dashboardPage: "overview" }),

  goAuth: (role) => set({ view: "auth", role: role ?? null, dashboardPage: "overview" }),

  goDashboard: (role, page = "overview") =>
    set({
      view: "dashboard",
      role,
      dashboardPage: page,
      mobileSidebarOpen: false,
      user: roleUserMap[role],
    }),

  goContact: () => set({ view: "contact" }),

  setDashboardPage: (page) => set({ dashboardPage: page, mobileSidebarOpen: false }),

  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setMobileSidebar: (open) => set({ mobileSidebarOpen: open }),

  toggleTheme: () =>
    set((s) => {
      const next = s.theme === "light" ? "dark" : "light";
      if (typeof document !== "undefined") {
        document.documentElement.classList.toggle("dark", next === "dark");
      }
      return { theme: next };
    }),

  setUser: (u) => set({ user: u }),

  revokeSession: (id) => set((s) => ({ sessions: s.sessions.filter((x) => x.id !== id) })),
  revokeAllSessions: () => set({ sessions: [{ id: "s1", device: "Current session", location: "—", lastActive: "Active now", current: true }] }),

  logout: () =>
    set({
      view: "landing",
      role: null,
      dashboardPage: "overview",
      mobileSidebarOpen: false,
      user: null,
    }),
}));
