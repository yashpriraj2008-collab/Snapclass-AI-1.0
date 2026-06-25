import { create } from "zustand";

export type Role = "founder" | "admin" | "teacher" | "student";
export type View =
  | "landing"
  | "auth"
  | "dashboard";

export type FounderPage =
  | "overview"
  | "institutes"
  | "subscriptions"
  | "access-codes"
  | "reports"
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
  | "settings";

export type TeacherPage =
  | "overview"
  | "attendance"
  | "classes"
  | "students"
  | "reports"
  | "settings";

export type StudentPage =
  | "overview"
  | "attendance"
  | "subjects"
  | "performance"
  | "faceid"
  | "settings";

export type DashboardPage =
  | FounderPage
  | AdminPage
  | TeacherPage
  | StudentPage;

interface AppState {
  // Navigation
  view: View;
  role: Role | null;
  dashboardPage: DashboardPage;

  // UI
  sidebarCollapsed: boolean;
  mobileSidebarOpen: boolean;
  theme: "light" | "dark";

  // Actions
  goLanding: () => void;
  goAuth: (role?: Role) => void;
  goDashboard: (role: Role, page?: DashboardPage) => void;
  setDashboardPage: (page: DashboardPage) => void;
  toggleSidebar: () => void;
  setMobileSidebar: (open: boolean) => void;
  toggleTheme: () => void;
  logout: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  view: "landing",
  role: null,
  dashboardPage: "overview",
  sidebarCollapsed: false,
  mobileSidebarOpen: false,
  theme: "light",

  goLanding: () =>
    set({ view: "landing", role: null, dashboardPage: "overview" }),

  goAuth: (role) => set({ view: "auth", role: role ?? null, dashboardPage: "overview" }),

  goDashboard: (role, page = "overview") =>
    set({ view: "dashboard", role, dashboardPage: page, mobileSidebarOpen: false }),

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

  logout: () =>
    set({ view: "landing", role: null, dashboardPage: "overview", mobileSidebarOpen: false }),
}));
