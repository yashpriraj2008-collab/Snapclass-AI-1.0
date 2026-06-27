import {
  LayoutDashboard, Building2, CreditCard, KeyRound, FileText, Settings,
  Users, GraduationCap, BookOpen, ClipboardCheck, BarChart3, CalendarClock,
  Award, ScanFace, Wallet, Cpu, Bell, NotebookPen, CalendarDays, Megaphone,
  Sparkles, Receipt, Crown, Shield, Users2,
} from "lucide-react";
import type { ComponentType } from "react";

export type NavItem = {
  label: string;
  page: string;
  icon: ComponentType<{ className?: string }>;
  badge?: string;
};

export const founderNav: NavItem[] = [
  { label: "Overview", page: "overview", icon: LayoutDashboard },
  { label: "Institutes", page: "institutes", icon: Building2 },
  { label: "Subscriptions", page: "subscriptions", icon: CreditCard, badge: "142" },
  { label: "Payments", page: "payments", icon: Wallet },
  { label: "Access Codes", page: "access-codes", icon: KeyRound },
  { label: "Leads", page: "leads", icon: Megaphone },
  { label: "AI Usage", page: "ai-usage", icon: Cpu },
  { label: "Reports", page: "reports", icon: FileText },
  { label: "Notifications", page: "notifications", icon: Bell },
  { label: "Settings", page: "settings", icon: Settings },
];

export const adminNav: NavItem[] = [
  { label: "Overview", page: "overview", icon: LayoutDashboard },
  { label: "Teachers", page: "teachers", icon: BookOpen, badge: "28" },
  { label: "Students", page: "students", icon: GraduationCap, badge: "482" },
  { label: "Classes", page: "classes", icon: Users },
  { label: "Subjects", page: "subjects", icon: BookOpen },
  { label: "Attendance", page: "attendance", icon: ClipboardCheck },
  { label: "Analytics", page: "analytics", icon: BarChart3 },
  { label: "Reports", page: "reports", icon: FileText },
  { label: "Billing", page: "billing", icon: CreditCard },
  { label: "Notifications", page: "notifications", icon: Bell },
  { label: "Settings", page: "settings", icon: Settings },
];

export const teacherNav: NavItem[] = [
  { label: "Overview", page: "overview", icon: LayoutDashboard },
  { label: "Today's Classes", page: "attendance", icon: CalendarClock },
  { label: "My Classes", page: "classes", icon: Users },
  { label: "Students", page: "students", icon: GraduationCap },
  { label: "Homework", page: "homework", icon: NotebookPen, badge: "3" },
  { label: "Reports", page: "reports", icon: FileText },
  { label: "Notifications", page: "notifications", icon: Bell },
  { label: "Settings", page: "settings", icon: Settings },
];

export const studentNav: NavItem[] = [
  { label: "Overview", page: "overview", icon: LayoutDashboard },
  { label: "Attendance", page: "attendance", icon: ClipboardCheck },
  { label: "Subjects", page: "subjects", icon: BookOpen },
  { label: "Timetable", page: "timetable", icon: CalendarDays },
  { label: "Homework", page: "homework", icon: NotebookPen, badge: "4" },
  { label: "Notices", page: "notices", icon: Megaphone },
  { label: "Performance", page: "performance", icon: Award },
  { label: "AI Insights", page: "ai-insights", icon: Sparkles },
  { label: "Face ID", page: "faceid", icon: ScanFace },
  { label: "Settings", page: "settings", icon: Settings },
];

export const parentNav: NavItem[] = [
  { label: "Overview", page: "overview", icon: LayoutDashboard },
  { label: "Attendance", page: "attendance", icon: ClipboardCheck },
  { label: "Performance", page: "performance", icon: Award },
  { label: "Homework", page: "homework", icon: NotebookPen },
  { label: "Notices", page: "notices", icon: Megaphone },
  { label: "Fees", page: "fees", icon: Receipt },
  { label: "Settings", page: "settings", icon: Settings },
];

export const roleNavMap = {
  founder: founderNav,
  admin: adminNav,
  teacher: teacherNav,
  student: studentNav,
  parent: parentNav,
};

export type RoleMeta = {
  label: string;
  icon: ComponentType<{ className?: string }>;
  accent: string;
};

export const roleMeta: Record<string, RoleMeta> = {
  founder: { label: "Founder HQ", icon: Crown, accent: "from-amber-500 to-orange-600" },
  admin: { label: "Admin Portal", icon: Shield, accent: "from-emerald-500 to-emerald-700" },
  teacher: { label: "Teacher App", icon: BookOpen, accent: "from-purple-500 to-purple-700" },
  student: { label: "Student Portal", icon: GraduationCap, accent: "from-sky-500 to-blue-600" },
  parent: { label: "Parent Portal", icon: Users2, accent: "from-rose-500 to-pink-600" },
};

export function navFor(role: string): NavItem[] {
  return roleNavMap[role as keyof typeof roleNavMap] ?? founderNav;
}
