/**
 * SnapClass AI 2.0 — Mock data for all dashboards
 * Realistic, typed, multi-tenant. No network calls.
 */

// ──────────────────────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────────────────────
export interface Metric {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  delta: number; // percent change
  trend: "up" | "down" | "flat";
  spark: number[];
}

export interface Institute {
  id: string;
  name: string;
  city: string;
  plan: "Starter" | "Growth" | "Scale" | "Enterprise";
  status: "active" | "trial" | "past_due" | "churned";
  students: number;
  teachers: number;
  mrr: number;
  joinedDays: number;
  logoColor: string;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  subjects: string[];
  classes: string[];
  students: number;
  attendanceRate: number;
  status: "active" | "invited" | "paused";
  avatarColor: string;
}

export interface Student {
  id: string;
  rollNo: string;
  name: string;
  email: string;
  className: string;
  attendanceRate: number;
  performance: number;
  status: "active" | "at_risk" | "excellent";
  avatarColor: string;
}

export interface ClassRow {
  id: string;
  name: string;
  grade: string;
  students: number;
  classTeacher: string;
  avgAttendance: number;
}

export interface Subject {
  id: string;
  name: string;
  teacher: string;
  classes: number;
  avgAttendance: number;
  color: string;
}

export interface AttendanceRecord {
  id: string;
  studentName: string;
  rollNo: string;
  className: string;
  subject: string;
  date: string;
  time: string;
  status: "present" | "absent" | "late";
  method: "manual" | "ai";
  markedBy: string;
}

export interface ActivityItem {
  id: string;
  type: "institute" | "subscription" | "attendance" | "alert" | "user";
  title: string;
  description: string;
  time: string;
}

// ──────────────────────────────────────────────────────────────
// Founder Dashboard
// ──────────────────────────────────────────────────────────────
export const founderMetrics: Metric[] = [
  {
    label: "Total MRR",
    value: 482000,
    prefix: "₹",
    delta: 12.4,
    trend: "up",
    spark: [320, 340, 380, 410, 430, 460, 482],
  },
  {
    label: "Active Institutes",
    value: 142,
    delta: 8.2,
    trend: "up",
    spark: [98, 105, 112, 118, 125, 134, 142],
  },
  {
    label: "Active Users",
    value: 18420,
    delta: 15.7,
    trend: "up",
    spark: [12, 13, 14, 15, 16, 17, 18.4],
  },
  {
    label: "Churn Rate",
    value: 2.1,
    suffix: "%",
    delta: -0.4,
    trend: "down",
    spark: [3.2, 3.0, 2.8, 2.5, 2.3, 2.2, 2.1],
  },
];

export const founderGrowth = [
  { month: "Jan", mrr: 280, institutes: 98, users: 9200 },
  { month: "Feb", mrr: 305, institutes: 105, users: 11000 },
  { month: "Mar", mrr: 335, institutes: 112, users: 12500 },
  { month: "Apr", mrr: 365, institutes: 118, users: 13800 },
  { month: "May", mrr: 395, institutes: 125, users: 15200 },
  { month: "Jun", mrr: 432, institutes: 134, users: 16800 },
  { month: "Jul", mrr: 482, institutes: 142, users: 18420 },
];

export const subscriptionBreakdown = [
  { name: "Starter", value: 58, color: "var(--chart-1)" },
  { name: "Growth", value: 47, color: "var(--chart-2)" },
  { name: "Scale", value: 28, color: "var(--chart-3)" },
  { name: "Enterprise", value: 9, color: "var(--chart-5)" },
];

export const founderInstitutes: Institute[] = [
  {
    id: "inst_001",
    name: "Sunrise Academy",
    city: "Mumbai",
    plan: "Growth",
    status: "active",
    students: 482,
    teachers: 28,
    mrr: 12000,
    joinedDays: 124,
    logoColor: "oklch(0.62 0.13 162)",
  },
  {
    id: "inst_002",
    name: "Bright Coaching Classes",
    city: "Delhi",
    plan: "Scale",
    status: "active",
    students: 1240,
    teachers: 64,
    mrr: 38000,
    joinedDays: 215,
    logoColor: "oklch(0.65 0.18 280)",
  },
  {
    id: "inst_003",
    name: "Future Institute",
    city: "Pune",
    plan: "Starter",
    status: "trial",
    students: 86,
    teachers: 8,
    mrr: 0,
    joinedDays: 8,
    logoColor: "oklch(0.75 0.16 75)",
  },
  {
    id: "inst_004",
    name: "Pinnacle Public School",
    city: "Bengaluru",
    plan: "Enterprise",
    status: "active",
    students: 2840,
    teachers: 142,
    mrr: 96000,
    joinedDays: 380,
    logoColor: "oklch(0.58 0.21 25)",
  },
  {
    id: "inst_005",
    name: "Vidya Mandir Tutorials",
    city: "Chennai",
    plan: "Growth",
    status: "active",
    students: 320,
    teachers: 18,
    mrr: 9500,
    joinedDays: 78,
    logoColor: "oklch(0.55 0.13 230)",
  },
  {
    id: "inst_006",
    name: "Apex Academy",
    city: "Hyderabad",
    plan: "Scale",
    status: "past_due",
    students: 540,
    teachers: 32,
    mrr: 22000,
    joinedDays: 156,
    logoColor: "oklch(0.62 0.13 162)",
  },
  {
    id: "inst_007",
    name: "Bright Minds Coaching",
    city: "Kolkata",
    plan: "Starter",
    status: "active",
    students: 124,
    teachers: 10,
    mrr: 3500,
    joinedDays: 32,
    logoColor: "oklch(0.65 0.18 280)",
  },
  {
    id: "inst_008",
    name: "Modern High School",
    city: "Jaipur",
    plan: "Growth",
    status: "active",
    students: 680,
    teachers: 38,
    mrr: 14500,
    joinedDays: 92,
    logoColor: "oklch(0.75 0.16 75)",
  },
];

export const founderActivity: ActivityItem[] = [
  {
    id: "a1",
    type: "institute",
    title: "Future Institute started trial",
    description: "Pune • Starter plan • 86 students expected",
    time: "8 min ago",
  },
  {
    id: "a2",
    type: "subscription",
    title: "Pinnacle Public School upgraded to Enterprise",
    description: "+₹58,000 MRR • 2,840 students • 142 teachers",
    time: "2 hours ago",
  },
  {
    id: "a3",
    type: "alert",
    title: "Apex Academy payment overdue 3 days",
    description: "Scale plan • ₹22,000 MRR at risk • Auto-retry in 24h",
    time: "5 hours ago",
  },
  {
    id: "a4",
    type: "user",
    title: "1,420 new students onboarded this week",
    description: "Across 12 institutes • Avg time-to-active: 4 min",
    time: "1 day ago",
  },
  {
    id: "a5",
    type: "attendance",
    title: "AI attendance accuracy at 99.2% this week",
    description: "184,200 faces processed • Avg latency 0.8s",
    time: "2 days ago",
  },
];

export const accessCodes = [
  { code: "SUNRISE-2024-A7K9", institute: "Sunrise Academy", status: "used", usedBy: "admin@sunrise.edu", usedAt: "2024-03-12" },
  { code: "BRIGHT-COACH-X2M8", institute: "Bright Coaching Classes", status: "used", usedBy: "pr@brightcoaching.in", usedAt: "2024-01-04" },
  { code: "FUTURE-INST-Q5R3", institute: "Future Institute", status: "used", usedBy: "admin@futureinst.edu", usedAt: "2024-06-18" },
  { code: "PINNACLE-SCH-Z9L4", institute: "Pinnacle Public School", status: "used", usedBy: "office@pinnacleschool.org", usedAt: "2023-12-11" },
  { code: "VIDYA-MAN-N3B7", institute: "Vidya Mandir Tutorials", status: "used", usedBy: "office@vidyamandir.edu", usedAt: "2024-04-22" },
  { code: "APEX-ACAD-T8W2", institute: "Apex Academy", status: "used", usedBy: "principal@apexacademy.edu", usedAt: "2024-02-14" },
  { code: "MODERN-HS-K6F1", institute: "Modern High School", status: "used", usedBy: "admin@modernhs.edu", usedAt: "2024-03-25" },
  { code: "GENESIS-EDU-H4D9", institute: "—", status: "unused", usedBy: "—", usedAt: "—" },
];

// ──────────────────────────────────────────────────────────────
// Admin Dashboard
// ──────────────────────────────────────────────────────────────
export const adminMetrics: Metric[] = [
  {
    label: "Total Students",
    value: 482,
    delta: 4.2,
    trend: "up",
    spark: [420, 432, 445, 458, 466, 475, 482],
  },
  {
    label: "Total Teachers",
    value: 28,
    delta: 0,
    trend: "flat",
    spark: [28, 28, 28, 28, 28, 28, 28],
  },
  {
    label: "Avg Attendance",
    value: 87.4,
    suffix: "%",
    delta: 2.1,
    trend: "up",
    spark: [82, 83, 84, 85, 86, 86.5, 87.4],
  },
  {
    label: "Active Classes",
    value: 14,
    delta: 2,
    trend: "up",
    spark: [10, 11, 11, 12, 12, 13, 14],
  },
];

export const adminAttendanceTrend = [
  { day: "Mon", present: 452, absent: 30, rate: 93.8 },
  { day: "Tue", present: 461, absent: 21, rate: 95.6 },
  { day: "Wed", present: 448, absent: 34, rate: 92.9 },
  { day: "Thu", present: 470, absent: 12, rate: 97.5 },
  { day: "Fri", present: 458, absent: 24, rate: 95.0 },
  { day: "Sat", present: 412, absent: 70, rate: 85.5 },
  { day: "Sun", present: 0, absent: 0, rate: 0 },
];

export const adminClassPerformance = [
  { class: "12-A", attendance: 94, students: 42 },
  { class: "12-B", attendance: 91, students: 38 },
  { class: "11-A", attendance: 88, students: 44 },
  { class: "11-B", attendance: 85, students: 41 },
  { class: "10-A", attendance: 92, students: 45 },
  { class: "10-B", attendance: 79, students: 40 },
];

export const adminTeachers: Teacher[] = [
  { id: "t1", name: "Dr. Anil Sharma", email: "anil.sharma@sunrise.edu", subjects: ["Mathematics", "Statistics"], classes: ["12-A", "12-B"], students: 84, attendanceRate: 95, status: "active", avatarColor: "oklch(0.62 0.13 162)" },
  { id: "t2", name: "Prof. Priya Gupta", email: "priya.gupta@sunrise.edu", subjects: ["Physics"], classes: ["12-A", "11-A"], students: 86, attendanceRate: 93, status: "active", avatarColor: "oklch(0.65 0.18 280)" },
  { id: "t3", name: "Dr. Rajesh Patel", email: "rajesh.patel@sunrise.edu", subjects: ["Chemistry"], classes: ["12-B", "11-B"], students: 79, attendanceRate: 88, status: "active", avatarColor: "oklch(0.75 0.16 75)" },
  { id: "t4", name: "Ms. Meera Rao", email: "meera.rao@sunrise.edu", subjects: ["English", "Literature"], classes: ["11-A", "10-A"], students: 89, attendanceRate: 91, status: "active", avatarColor: "oklch(0.58 0.21 25)" },
  { id: "t5", name: "Mr. Karan Verma", email: "karan.verma@sunrise.edu", subjects: ["Biology"], classes: ["12-A"], students: 42, attendanceRate: 96, status: "active", avatarColor: "oklch(0.55 0.13 230)" },
  { id: "t6", name: "Ms. Sara Khan", email: "sara.khan@sunrise.edu", subjects: ["Computer Science"], classes: ["11-A", "10-B"], students: 85, attendanceRate: 0, status: "invited", avatarColor: "oklch(0.62 0.13 162)" },
  { id: "t7", name: "Dr. Vikram Iyer", email: "vikram.iyer@sunrise.edu", subjects: ["Mathematics"], classes: ["10-A", "10-B"], students: 85, attendanceRate: 84, status: "active", avatarColor: "oklch(0.65 0.18 280)" },
  { id: "t8", name: "Prof. Nisha Joshi", email: "nisha.joshi@sunrise.edu", subjects: ["Hindi", "Sanskrit"], classes: ["11-B"], students: 41, attendanceRate: 0, status: "paused", avatarColor: "oklch(0.75 0.16 75)" },
];

export const adminStudents: Student[] = [
  { id: "s1", rollNo: "SC001", name: "Aarav Mehta", email: "aarav.mehta@student.edu", className: "12-A", attendanceRate: 96, performance: 92, status: "excellent", avatarColor: "oklch(0.62 0.13 162)" },
  { id: "s2", rollNo: "SC002", name: "Diya Sharma", email: "diya.sharma@student.edu", className: "12-A", attendanceRate: 94, performance: 89, status: "excellent", avatarColor: "oklch(0.65 0.18 280)" },
  { id: "s3", rollNo: "SC003", name: "Vivaan Gupta", email: "vivaan.gupta@student.edu", className: "12-A", attendanceRate: 71, performance: 65, status: "at_risk", avatarColor: "oklch(0.75 0.16 75)" },
  { id: "s4", rollNo: "SC004", name: "Ananya Patel", email: "ananya.patel@student.edu", className: "12-A", attendanceRate: 88, performance: 84, status: "active", avatarColor: "oklch(0.58 0.21 25)" },
  { id: "s5", rollNo: "SC005", name: "Arjun Reddy", email: "arjun.reddy@student.edu", className: "12-B", attendanceRate: 91, performance: 87, status: "active", avatarColor: "oklch(0.55 0.13 230)" },
  { id: "s6", rollNo: "SC006", name: "Ishita Nair", email: "ishita.nair@student.edu", className: "12-B", attendanceRate: 78, performance: 72, status: "at_risk", avatarColor: "oklch(0.62 0.13 162)" },
  { id: "s7", rollNo: "SC007", name: "Kabir Singh", email: "kabir.singh@student.edu", className: "11-A", attendanceRate: 95, performance: 91, status: "excellent", avatarColor: "oklch(0.65 0.18 280)" },
  { id: "s8", rollNo: "SC008", name: "Saanvi Desai", email: "saanvi.desai@student.edu", className: "11-A", attendanceRate: 86, performance: 82, status: "active", avatarColor: "oklch(0.75 0.16 75)" },
  { id: "s9", rollNo: "SC009", name: "Reyansh Kumar", email: "reyansh.kumar@student.edu", className: "10-A", attendanceRate: 92, performance: 88, status: "active", avatarColor: "oklch(0.58 0.21 25)" },
  { id: "s10", rollNo: "SC010", name: "Myra Iyer", email: "myra.iyer@student.edu", className: "10-B", attendanceRate: 68, performance: 62, status: "at_risk", avatarColor: "oklch(0.55 0.13 230)" },
];

export const adminClasses: ClassRow[] = [
  { id: "c1", name: "12-A Science", grade: "12", students: 42, classTeacher: "Dr. Anil Sharma", avgAttendance: 94 },
  { id: "c2", name: "12-B Science", grade: "12", students: 38, classTeacher: "Dr. Rajesh Patel", avgAttendance: 91 },
  { id: "c3", name: "11-A Commerce", grade: "11", students: 44, classTeacher: "Ms. Meera Rao", avgAttendance: 88 },
  { id: "c4", name: "11-B Arts", grade: "11", students: 41, classTeacher: "Prof. Nisha Joshi", avgAttendance: 85 },
  { id: "c5", name: "10-A", grade: "10", students: 45, classTeacher: "Dr. Vikram Iyer", avgAttendance: 92 },
  { id: "c6", name: "10-B", grade: "10", students: 40, classTeacher: "Dr. Vikram Iyer", avgAttendance: 79 },
  { id: "c7", name: "9-A", grade: "9", students: 43, classTeacher: "Ms. Sara Khan", avgAttendance: 90 },
  { id: "c8", name: "9-B", grade: "9", students: 39, classTeacher: "Ms. Sara Khan", avgAttendance: 87 },
];

export const adminSubjects: Subject[] = [
  { id: "sub1", name: "Mathematics", teacher: "Dr. Anil Sharma", classes: 2, avgAttendance: 95, color: "oklch(0.62 0.13 162)" },
  { id: "sub2", name: "Physics", teacher: "Prof. Priya Gupta", classes: 2, avgAttendance: 93, color: "oklch(0.65 0.18 280)" },
  { id: "sub3", name: "Chemistry", teacher: "Dr. Rajesh Patel", classes: 2, avgAttendance: 88, color: "oklch(0.75 0.16 75)" },
  { id: "sub4", name: "English", teacher: "Ms. Meera Rao", classes: 2, avgAttendance: 91, color: "oklch(0.58 0.21 25)" },
  { id: "sub5", name: "Biology", teacher: "Mr. Karan Verma", classes: 1, avgAttendance: 96, color: "oklch(0.55 0.13 230)" },
  { id: "sub6", name: "Computer Science", teacher: "Ms. Sara Khan", classes: 2, avgAttendance: 0, color: "oklch(0.62 0.13 162)" },
];

// ──────────────────────────────────────────────────────────────
// Teacher Dashboard
// ──────────────────────────────────────────────────────────────
export const teacherMetrics: Metric[] = [
  {
    label: "Today's Classes",
    value: 4,
    delta: 0,
    trend: "flat",
    spark: [4, 4, 4, 4, 4, 4, 4],
  },
  {
    label: "Students Today",
    value: 168,
    delta: 3,
    trend: "up",
    spark: [150, 155, 158, 160, 162, 165, 168],
  },
  {
    label: "Avg Attendance",
    value: 92.3,
    suffix: "%",
    delta: 1.8,
    trend: "up",
    spark: [88, 89, 90, 90.5, 91, 91.8, 92.3],
  },
  {
    label: "Pending Tasks",
    value: 3,
    delta: -2,
    trend: "down",
    spark: [6, 5, 5, 4, 4, 3, 3],
  },
];

export const teacherTodayClasses = [
  { id: "tc1", time: "08:30 — 09:30", subject: "Mathematics", className: "12-A", room: "Room 204", students: 42, status: "completed", attendanceMarked: 42 },
  { id: "tc2", time: "09:45 — 10:45", subject: "Mathematics", className: "12-B", room: "Room 204", students: 38, status: "completed", attendanceMarked: 38 },
  { id: "tc3", time: "11:15 — 12:15", subject: "Statistics", className: "12-A", room: "Room 211", students: 42, status: "in_progress", attendanceMarked: 28 },
  { id: "tc4", time: "14:00 — 15:00", subject: "Mathematics", className: "11-A", room: "Room 204", students: 44, status: "upcoming", attendanceMarked: 0 },
];

export const teacherPendingTasks = [
  { id: "pt1", title: "Mark attendance for 12-A Statistics", priority: "high", dueIn: "Now", action: "Mark" },
  { id: "pt2", title: "Grade Unit Test 3 — 12-A Mathematics", priority: "high", dueIn: "Today", action: "Grade" },
  { id: "pt3", title: "Review performance report for 10-B", priority: "medium", dueIn: "Tomorrow", action: "Review" },
];

export const teacherClassPerformance = [
  { class: "12-A", avg: 92, top: 98, low: 71 },
  { class: "12-B", avg: 88, top: 95, low: 65 },
  { class: "11-A", avg: 85, top: 96, low: 68 },
];

// ──────────────────────────────────────────────────────────────
// Student Dashboard
// ──────────────────────────────────────────────────────────────
export const studentMetrics: Metric[] = [
  {
    label: "Overall Attendance",
    value: 92.4,
    suffix: "%",
    delta: 2.1,
    trend: "up",
    spark: [88, 89, 89.5, 90, 91, 91.8, 92.4],
  },
  {
    label: "Subjects Enrolled",
    value: 6,
    delta: 0,
    trend: "flat",
    spark: [6, 6, 6, 6, 6, 6, 6],
  },
  {
    label: "Avg Performance",
    value: 87.5,
    suffix: "%",
    delta: 3.4,
    trend: "up",
    spark: [82, 83, 84, 85, 86, 86.8, 87.5],
  },
  {
    label: "Classes This Week",
    value: 18,
    delta: 0,
    trend: "flat",
    spark: [18, 18, 18, 18, 18, 18, 18],
  },
];

export const studentSubjects = [
  { id: "ss1", name: "Mathematics", teacher: "Dr. Anil Sharma", attendance: 96, performance: 92, color: "oklch(0.62 0.13 162)", nextClass: "Today 14:00" },
  { id: "ss2", name: "Physics", teacher: "Prof. Priya Gupta", attendance: 94, performance: 89, color: "oklch(0.65 0.18 280)", nextClass: "Tomorrow 08:30" },
  { id: "ss3", name: "Chemistry", teacher: "Dr. Rajesh Patel", attendance: 88, performance: 84, color: "oklch(0.75 0.16 75)", nextClass: "Today 09:45" },
  { id: "ss4", name: "English", teacher: "Ms. Meera Rao", attendance: 91, performance: 86, color: "oklch(0.58 0.21 25)", nextClass: "Tomorrow 11:15" },
  { id: "ss5", name: "Biology", teacher: "Mr. Karan Verma", attendance: 95, performance: 91, color: "oklch(0.55 0.13 230)", nextClass: "Friday 14:00" },
  { id: "ss6", name: "Computer Science", teacher: "Ms. Sara Khan", attendance: 90, performance: 83, color: "oklch(0.62 0.13 162)", nextClass: "Wednesday 09:45" },
];

export const studentAttendanceHistory = [
  { date: "Jun 24", subject: "Mathematics", status: "present", method: "ai", time: "08:32" },
  { date: "Jun 24", subject: "Chemistry", status: "present", method: "ai", time: "09:47" },
  { date: "Jun 24", subject: "Biology", status: "present", method: "manual", time: "11:18" },
  { date: "Jun 23", subject: "Mathematics", status: "present", method: "ai", time: "08:30" },
  { date: "Jun 23", subject: "Physics", status: "absent", method: "ai", time: "09:45" },
  { date: "Jun 23", subject: "English", status: "present", method: "manual", time: "11:15" },
  { date: "Jun 22", subject: "Mathematics", status: "present", method: "ai", time: "08:31" },
  { date: "Jun 22", subject: "Chemistry", status: "late", method: "ai", time: "09:52" },
  { date: "Jun 21", subject: "Mathematics", status: "present", method: "ai", time: "08:33" },
  { date: "Jun 21", subject: "Physics", status: "present", method: "ai", time: "09:44" },
];

export const studentPerformanceTrend = [
  { month: "Jan", score: 78, attendance: 88 },
  { month: "Feb", score: 80, attendance: 89 },
  { month: "Mar", score: 82, attendance: 89.5 },
  { month: "Apr", score: 83, attendance: 90 },
  { month: "May", score: 85, attendance: 91 },
  { month: "Jun", score: 87.5, attendance: 92.4 },
];

// ──────────────────────────────────────────────────────────────
// Attendance (shared)
// ──────────────────────────────────────────────────────────────
export const attendanceRoster = [
  { id: "r1", rollNo: "SC001", name: "Aarav Mehta", status: "present" as const, confidence: 99.2 },
  { id: "r2", rollNo: "SC002", name: "Diya Sharma", status: "present" as const, confidence: 98.7 },
  { id: "r3", rollNo: "SC003", name: "Vivaan Gupta", status: "absent" as const, confidence: 0 },
  { id: "r4", rollNo: "SC004", name: "Ananya Patel", status: "present" as const, confidence: 99.5 },
  { id: "r5", rollNo: "SC005", name: "Arjun Reddy", status: "present" as const, confidence: 97.4 },
  { id: "r6", rollNo: "SC006", name: "Ishita Nair", status: "absent" as const, confidence: 0 },
  { id: "r7", rollNo: "SC007", name: "Kabir Singh", status: "present" as const, confidence: 98.9 },
  { id: "r8", rollNo: "SC008", name: "Saanvi Desai", status: "late" as const, confidence: 96.1 },
  { id: "r9", rollNo: "SC009", name: "Reyansh Kumar", status: "present" as const, confidence: 99.1 },
  { id: "r10", rollNo: "SC010", name: "Myra Iyer", status: "absent" as const, confidence: 0 },
  { id: "r11", rollNo: "SC011", name: "Vihaan Mehta", status: "present" as const, confidence: 98.3 },
  { id: "r12", rollNo: "SC012", name: "Aanya Khanna", status: "present" as const, confidence: 97.8 },
];

export const attendanceAnalytics = [
  { week: "W1", present: 412, absent: 38, rate: 91.5 },
  { week: "W2", present: 425, absent: 25, rate: 94.4 },
  { week: "W3", present: 418, absent: 32, rate: 92.9 },
  { week: "W4", present: 432, absent: 18, rate: 96.0 },
];

// ──────────────────────────────────────────────────────────────
// Landing page data
// ──────────────────────────────────────────────────────────────
export const landingStats = [
  { value: 142, suffix: "+", label: "Institutes" },
  { value: 18.4, suffix: "K", label: "Active Students" },
  { value: 99.2, suffix: "%", label: "AI Accuracy" },
  { value: 4.9, suffix: "/5", label: "Customer Rating" },
];

export const testimonials = [
  {
    quote:
      "SnapClass AI replaced three different tools for us. The face-recognition attendance alone saves 6 hours per teacher per week — and parents finally trust the numbers.",
    name: "Dr. Anjali Mehta",
    title: "Principal, Sunrise Academy",
    avatarColor: "oklch(0.62 0.13 162)",
    initials: "AM",
  },
  {
    quote:
      "We scaled from 1 to 14 branches in 8 months. The multi-tenant architecture meant each branch head got their own dashboard without IT involvement.",
    name: "Rohan Agarwal",
    title: "Founder, Bright Coaching Classes",
    avatarColor: "oklch(0.65 0.18 280)",
    initials: "RA",
  },
  {
    quote:
      "The founder dashboard gives me real-time MRR, churn, and institute health in one view. It's the only tool where I don't have to ask the team for a report.",
    name: "Sneha Kapoor",
    title: "COO, Pinnacle Group",
    avatarColor: "oklch(0.75 0.16 75)",
    initials: "SK",
  },
  {
    quote:
      "As a teacher, the today-classes view is gold. I open my phone, see my roster, and AI attendance marks itself as students walk in. Game-changer.",
    name: "Karan Verma",
    title: "Senior Faculty, Sunrise Academy",
    avatarColor: "oklch(0.58 0.21 25)",
    initials: "KV",
  },
  {
    quote:
      "My attendance % jumped from 71% to 94% in one term — the app pinged me every time I missed class. That visibility changed my habits.",
    name: "Aarav Mehta",
    title: "Class 12-A Student",
    avatarColor: "oklch(0.55 0.13 230)",
    initials: "AM",
  },
  {
    quote:
      "Subscription management is the cleanest I've seen in EdTech. Auto-retry, plan upgrades, and instant access-code generation — zero spreadsheet work.",
    name: "Vikram Iyer",
    title: "Operations Lead, Modern High",
    avatarColor: "oklch(0.62 0.13 162)",
    initials: "VI",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    monthly: 2999,
    annual: 29990,
    tagline: "For small coaching centres getting started",
    features: [
      "Up to 100 students",
      "2 admin accounts",
      "Manual attendance",
      "Basic reports & analytics",
      "Email support",
      "Mobile app for teachers",
    ],
    highlight: false,
    cta: "Start 14-day trial",
  },
  {
    name: "Growth",
    monthly: 8999,
    annual: 89990,
    tagline: "For growing schools that need AI attendance",
    features: [
      "Up to 1,000 students",
      "10 admin/teacher accounts",
      "AI face-recognition attendance",
      "Real-time dashboards",
      "Advanced analytics & exports",
      "Priority email + chat support",
      "Parent portal (early access)",
    ],
    highlight: true,
    cta: "Start 14-day trial",
  },
  {
    name: "Scale",
    monthly: 24999,
    annual: 249990,
    tagline: "For multi-branch institutes and big schools",
    features: [
      "Up to 5,000 students",
      "Unlimited staff accounts",
      "Multi-branch dashboards",
      "Custom AI model fine-tuning",
      "API access & webhooks",
      "Dedicated success manager",
      "99.9% uptime SLA",
    ],
    highlight: false,
    cta: "Book a demo",
  },
];

export const faqs = [
  {
    q: "How does AI face recognition attendance work?",
    a: "Students walk into class and the teacher opens the AI Attendance tab on any device with a camera. SnapClass AI processes faces locally on-device for privacy, matches them against enrolled embeddings in under 1 second, and marks attendance in real-time. No student needs to touch any device.",
  },
  {
    q: "Is student biometric data secure?",
    a: "Yes. Face embeddings (not raw images) are stored encrypted in Supabase with row-level security. Only the student's own account and their institute's authorised admins can read them. Embeddings are never shared across institutes and can be deleted on request.",
  },
  {
    q: "Can I use SnapClass AI across multiple branches?",
    a: "Yes. The Scale plan supports multi-branch dashboards with per-branch admins, unified reporting, and centralised billing. Each branch gets its own isolated tenant while the founder/owner sees aggregated metrics across all branches.",
  },
  {
    q: "What happens if internet goes down?",
    a: "The teacher app caches the day's roster locally and syncs attendance the moment connectivity returns. AI attendance requires internet for the initial face match but can fall back to manual marking in offline mode.",
  },
  {
    q: "Do you support Razorpay for payments?",
    a: "Yes. Subscriptions are billed via Razorpay with auto-retry on failed payments, UPI/card/net-banking support, GST invoices, and proration on plan changes. Founders can view MRR, churn, and outstanding dues in real-time.",
  },
  {
    q: "How long does onboarding take?",
    a: "A typical 500-student institute goes live in under 2 hours: 15 minutes for admin setup, 30 minutes for student/teacher CSV upload, 30 minutes for face enrollment, and the rest for training. Our team assists over Zoom for Growth and Scale plans.",
  },
  {
    q: "Can parents view attendance?",
    a: "Yes — the parent portal is in early access on the Growth plan and generally available on Scale. Parents get a mobile-friendly dashboard showing their child's daily attendance, subject-wise performance, and instant alerts for absences.",
  },
  {
    q: "Do you offer a free trial?",
    a: "Every plan starts with a 14-day free trial — no credit card required. You can invite teachers, enroll students, set up classes, and try both manual and AI attendance end-to-end before paying.",
  },
];

export const features = [
  {
    icon: "camera",
    title: "AI Face Attendance",
    desc: "Students walk in, faces are matched in under 1s. 99.2% accuracy. No queues, no roll calls, no buddy-punching.",
  },
  {
    icon: "building",
    title: "Multi-Tenant Institutes",
    desc: "Each institute gets an isolated tenant with RLS-backed row security. Scale to 10,000+ institutes on one schema.",
  },
  {
    icon: "chart",
    title: "Real-Time Dashboards",
    desc: "Founder, admin, teacher, and student dashboards update live via WebSocket. No refresh, no stale data.",
  },
  {
    icon: "users",
    title: "Role-Based Access",
    desc: "Granular permissions for founder, admin, teacher, and student — every role sees exactly what they should.",
  },
  {
    icon: "card",
    title: "Subscription Billing",
    desc: "Razorpay-powered subscriptions with auto-retry, proration, and instant access-code generation.",
  },
  {
    icon: "bell",
    title: "Smart Notifications",
    desc: "Parents, teachers, and admins get instant alerts for absences, low attendance, and overdue payments.",
  },
];
