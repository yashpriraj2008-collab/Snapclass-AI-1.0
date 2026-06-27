"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap, ChevronLeft, X, Crown,
  LogOut, Search, Bell, Moon, Sun, Menu, ChevronDown,
  User as UserIcon, Settings as SettingsIcon, CheckCircle2, AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store";
import { navFor, roleMeta, type NavItem } from "./shared/nav-config";
import { AIChatbot } from "./shared/AIChatbot";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger, DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const dashboardPage = useAppStore((s) => s.dashboardPage);
  const setDashboardPage = useAppStore((s) => s.setDashboardPage);
  const sidebarCollapsed = useAppStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useAppStore((s) => s.toggleSidebar);
  const mobileSidebarOpen = useAppStore((s) => s.mobileSidebarOpen);
  const setMobileSidebar = useAppStore((s) => s.setMobileSidebar);
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const logout = useAppStore((s) => s.logout);
  const { signOut, signOutEverywhere } = useAuth();

  // Real sign-out — calls Supabase + clears Zustand state
  const handleLogout = async () => {
    await signOut();
    toast.success("Signed out successfully");
  };

  const role = (useAppStore((s) => s.role) ?? "founder") as "founder" | "admin" | "teacher" | "student" | "parent";
  const user = useAppStore((s) => s.user);
  const [search, setSearch] = useState("");
  const nav = navFor(role);
  const meta = roleMeta[role];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="flex min-h-screen bg-background"
    >
      {/* Desktop sidebar */}
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 flex-col border-r border-border bg-sidebar transition-[width] duration-300 lg:flex",
          sidebarCollapsed ? "w-[68px]" : "w-[260px]"
        )}
      >
        <SidebarContent
          nav={nav}
          role={role}
          meta={meta}
          activePage={dashboardPage}
          collapsed={sidebarCollapsed}
          onNavigate={(p) => setDashboardPage(p as never)}
          onToggle={toggleSidebar}
          onLogout={handleLogout}
        />
      </aside>

      {/* Mobile sidebar drawer */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-background/60 backdrop-blur-sm"
              onClick={() => setMobileSidebar(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
              className="absolute left-0 top-0 h-full w-[260px] border-r border-border bg-sidebar"
            >
              <SidebarContent
                nav={nav}
                role={role}
                meta={meta}
                activePage={dashboardPage}
                collapsed={false}
                onNavigate={(p) => setDashboardPage(p as never)}
                onClose={() => setMobileSidebar(false)}
                onLogout={handleLogout}
              />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md sm:px-6">
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileSidebar(true)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-4 w-4" />
          </button>

          {/* Breadcrumb */}
          <div className="hidden items-center gap-1.5 text-sm sm:flex">
            <span className="text-muted-foreground">{meta.label}</span>
            <span className="text-muted-foreground/40">/</span>
            <span className="font-medium capitalize">{dashboardPage.replace(/-/g, " ")}</span>
          </div>

          {/* Search */}
          <div className="ml-auto hidden items-center md:flex">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search students, classes, reports..."
                className="h-9 w-64 rounded-lg border border-border bg-card pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <kbd className="absolute right-2 top-1/2 -translate-y-1/2 rounded border border-border bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                ⌘K
              </kbd>
            </div>
          </div>

          {/* Actions */}
          <div className="ml-auto flex items-center gap-1.5 md:ml-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Notifications Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  aria-label="Notifications"
                  className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Bell className="h-4 w-4" />
                  <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-rose-500" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel className="flex items-center justify-between">
                  <span>Notifications</span>
                  <span className="rounded-full bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-rose-600">3 new</span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="flex items-start gap-2 py-2">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <div className="flex-1">
                    <div className="text-xs font-medium">Apex Academy payment overdue</div>
                    <div className="text-[10px] text-muted-foreground">3 days ago</div>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex items-start gap-2 py-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <div className="flex-1">
                    <div className="text-xs font-medium">Future Institute started trial</div>
                    <div className="text-[10px] text-muted-foreground">8 min ago</div>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex items-start gap-2 py-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <div className="flex-1">
                    <div className="text-xs font-medium">Pinnacle School upgraded to Enterprise</div>
                    <div className="text-[10px] text-muted-foreground">2 hours ago</div>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="justify-center text-xs text-primary" onClick={() => setDashboardPage("notifications" as never)}>
                  View all notifications
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Profile Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="ml-1 flex items-center gap-2.5 rounded-lg border border-border bg-card px-2.5 py-1.5 transition-colors hover:bg-muted/40">
                  <div className={cn("flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br text-white", meta.accent)}>
                    <meta.icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="hidden text-left sm:block">
                    <div className="text-xs font-semibold">
                      {user?.name ?? "Guest"}
                    </div>
                    <div className="text-[10px] capitalize text-muted-foreground">{role}</div>
                  </div>
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold">{user?.name ?? "Guest"}</span>
                    <span className="text-xs text-muted-foreground">{user?.email ?? "—"}</span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setDashboardPage("settings" as never)}>
                  <UserIcon className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDashboardPage("settings" as never)}>
                  <SettingsIcon className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem onClick={toggleTheme}>
                  {theme === "dark" ? <Sun className="mr-2 h-4 w-4" /> : <Moon className="mr-2 h-4 w-4" />}
                  {theme === "dark" ? "Light mode" : "Dark mode"}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-rose-600 focus:text-rose-600" onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-x-hidden px-4 py-6 sm:px-6 sm:py-8">
          <motion.div
            key={role + dashboardPage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-7xl"
          >
            {children}
          </motion.div>
        </main>
      </div>

      {/* Floating AI assistant — available on every dashboard */}
      <AIChatbot />
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// Sidebar inner
// ─────────────────────────────────────────────────────────────
function SidebarContent({
  nav, role, meta, activePage, collapsed, onNavigate, onToggle, onClose, onLogout,
}: {
  nav: NavItem[];
  role: string;
  meta: { label: string; icon: React.ComponentType<{ className?: string }>; accent: string };
  activePage: string;
  collapsed: boolean;
  onNavigate: (page: string) => void;
  onToggle?: () => void;
  onClose?: () => void;
  onLogout?: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className={cn("flex items-center border-b border-sidebar-border px-4 py-4", collapsed && "justify-center px-2")}>
        <button
          onClick={onClose}
          className="flex items-center gap-2.5"
          aria-label={collapsed ? "Expand" : "SnapClass AI"}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient shadow-glow">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          {!collapsed && (
            <div className="text-left">
              <div className="text-sm font-semibold tracking-tight">
                SnapClass<span className="text-primary"> AI</span>
              </div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                {meta.label}
              </div>
            </div>
          )}
        </button>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-auto flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-sidebar-accent lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className={cn("flex-1 overflow-y-auto scrollbar-thin py-3", collapsed ? "px-2" : "px-3")}>
        <ul className="space-y-0.5">
          {nav.map((item, navIndex) => {
            const active = activePage === item.page;
            return (
              <motion.li
                key={item.page}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: Math.min(navIndex * 0.03, 0.3), ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  onClick={() => onNavigate(item.page)}
                  className={cn(
                    "group relative flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all",
                    collapsed && "justify-center px-0",
                    active
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  )}
                  title={collapsed ? item.label : undefined}
                >
                  {active && (
                    <motion.span
                      layoutId="sidebar-active"
                      className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-primary"
                    />
                  )}
                  <span className={cn(
                    "shrink-0 transition-colors",
                    active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                  )}>
                    <item.icon className="h-4 w-4" />
                  </span>
                  {!collapsed && <span className="flex-1 text-left">{item.label}</span>}
                  {!collapsed && item.badge && (
                    <span className={cn(
                      "rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
                      active ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"
                    )}>
                      {item.badge}
                    </span>
                  )}
                </button>
              </motion.li>
            );
          })}
        </ul>
      </nav>

      {/* Upgrade card (non-collapsed only) */}
      {!collapsed && role !== "founder" && (
        <div className="px-3 pb-3">
          <div className="rounded-xl border border-sidebar-border bg-gradient-to-br from-sidebar-accent/60 to-transparent p-3.5">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Crown className="h-3.5 w-3.5" />
              </div>
              <div>
                <div className="text-xs font-semibold">Upgrade to Scale</div>
                <div className="text-[10px] text-muted-foreground">Unlock multi-branch</div>
              </div>
            </div>
            <Button size="sm" className="mt-2.5 w-full h-7 text-xs">Upgrade</Button>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className={cn("border-t border-sidebar-border p-3", collapsed && "px-2")}>
        <button
          onClick={onLogout}
          className={cn(
            "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground/80 transition-colors hover:bg-rose-500/10 hover:text-rose-600",
            collapsed && "justify-center px-0"
          )}
          title={collapsed ? "Sign out" : undefined}
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && "Sign out"}
        </button>

        {onToggle && (
          <button
            onClick={onToggle}
            className={cn(
              "mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground/60 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground",
              collapsed && "justify-center px-0"
            )}
          >
            <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
            {!collapsed && "Collapse"}
          </button>
        )}
      </div>
    </div>
  );
}
