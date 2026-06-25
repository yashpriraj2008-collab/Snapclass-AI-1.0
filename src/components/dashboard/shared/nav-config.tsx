"use client";

import {
  LayoutDashboard, Building2, CreditCard, KeyRound, FileText, Settings,
  Users, GraduationCap, BookOpen, ClipboardCheck, BarChart3, CalendarClock,
  Award, ScanFace, Wallet, Cpu, Bell, NotebookPen, CalendarDays, Megaphone,
  Sparkles, Receipt, Crown, Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type NavItem = {
  label: string;
  page: string;
  icon: React.ReactNode;
  badge?: string;
};

export const founderNav: NavItem[] = [
  { label: "Overview", page: "overview", icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: "Institutes", page: "institutes", icon: <Building2 className="h-4 w-4" /> },
  { label: "Subscriptions", page: "subscriptions", icon: <CreditCard className="h-4 w-4" />, badge: "142" },
  { label: "Payments", page: "payments", icon: <Wallet className="h-4 w-4" /> },
  { label: "Access Codes", page: "access-codes", icon: <KeyRound className="h-4 w-4" /> },
  { label: "AI Usage", page: "ai-usage", icon: <Cpu className="h-4 w-4" /> },
  { label: "Reports", page: "reports", icon: <FileText className="h-4 w-4" /> },
  { label: "Notifications", page: "notifications", icon: <Bell className="h-4 w-4" /> },
  { label: "Settings", page: "settings", icon: <Settings className="h-4 w-4" /> },
];

export const adminNav: NavItem[] = [
  { label: "Overview", page: "overview", icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: "Teachers", page: "teachers", icon: <BookOpen className="h-4 w-4" />, badge: "28" },
  { label: "Students", page: "students", icon: <GraduationCap className="h-4 w-4" />, badge: "482" },
  { label: "Classes", page: "classes", icon: <Users className="h-4 w-4" /> },
  { label: "Subjects", page: "subjects", icon: <BookOpen className="h-4 w-4" /> },
  { label: "Attendance", page: "attendance", icon: <ClipboardCheck className="h-4 w-4" /> },
  { label: "Analytics", page: "analytics", icon: <BarChart3 className="h-4 w-4" /> },
  { label: "Reports", page: "reports", icon: <FileText className="h-4 w-4" /> },
  { label: "Notifications", page: "notifications", icon: <Bell className="h-4 w-4" /> },
  { label: "Settings", page: "settings", icon: <Settings className="h-4 w-4" /> },
];

export const teacherNav: NavItem[] = [
  { label: "Overview", page: "overview", icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: "Today's Classes", page: "attendance", icon: <CalendarClock className="h-4 w-4" /> },
  { label: "My Classes", page: "classes", icon: <Users className="h-4 w-4" /> },
  { label: "Students", page: "students", icon: <GraduationCap className="h-4 w-4" /> },
  { label: "Homework", page: "homework", icon: <NotebookPen className="h-4 w-4" />, badge: "3" },
  { label: "Reports", page: "reports", icon: <FileText className="h-4 w-4" /> },
  { label: "Notifications", page: "notifications", icon: <Bell className="h-4 w-4" /> },
  { label: "Settings", page: "settings", icon: <Settings className="h-4 w-4" /> },
];

export const studentNav: NavItem[] = [
  { label: "Overview", page: "overview", icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: "Attendance", page: "attendance", icon: <ClipboardCheck className="h-4 w-4" /> },
  { label: "Subjects", page: "subjects", icon: <BookOpen className="h-4 w-4" /> },
  { label: "Timetable", page: "timetable", icon: <CalendarDays className="h-4 w-4" /> },
  { label: "Homework", page: "homework", icon: <NotebookPen className="h-4 w-4" />, badge: "4" },
  { label: "Notices", page: "notices", icon: <Megaphone className="h-4 w-4" /> },
  { label: "Performance", page: "performance", icon: <Award className="h-4 w-4" /> },
  { label: "AI Insights", page: "ai-insights", icon: <Sparkles className="h-4 w-4" /> },
  { label: "Face ID", page: "faceid", icon: <ScanFace className="h-4 w-4" /> },
  { label: "Settings", page: "settings", icon: <Settings className="h-4 w-4" /> },
];

export const parentNav: NavItem[] = [
  { label: "Overview", page: "overview", icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: "Attendance", page: "attendance", icon: <ClipboardCheck className="h-4 w-4" /> },
  { label: "Performance", page: "performance", icon: <Award className="h-4 w-4" /> },
  { label: "Homework", page: "homework", icon: <NotebookPen className="h-4 w-4" /> },
  { label: "Notices", page: "notices", icon: <Megaphone className="h-4 w-4" /> },
  { label: "Fees", page: "fees", icon: <Receipt className="h-4 w-4" /> },
  { label: "Settings", page: "settings", icon: <Settings className="h-4 w-4" /> },
];

export const roleNavMap = {
  founder: founderNav,
  admin: adminNav,
  teacher: teacherNav,
  student: studentNav,
  parent: parentNav,
};

export const roleMeta = {
  founder: { label: "Founder HQ", icon: <Crown className="h-4 w-4" />, accent: "from-amber-500 to-orange-600" },
  admin: { label: "Admin Portal", icon: <Shield className="h-4 w-4" />, accent: "from-emerald-500 to-emerald-700" },
  teacher: { label: "Teacher App", icon: <BookOpen className="h-4 w-4" />, accent: "from-purple-500 to-purple-700" },
  student: { label: "Student Portal", icon: <GraduationCap className="h-4 w-4" />, accent: "from-sky-500 to-blue-600" },
  parent: { label: "Parent Portal", icon: <Users2 className="h-4 w-4" />, accent: "from-rose-500 to-pink-600" },
};

import { Users2 } from "lucide-react";

export function navFor(role: string): NavItem[] {
  return roleNavMap[role as keyof typeof roleNavMap] ?? founderNav;
}

export function cnNav(...inputs: Parameters<typeof cn>) {
  return cn(inputs);
}
