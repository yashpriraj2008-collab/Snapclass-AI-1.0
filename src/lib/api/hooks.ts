"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { institutesApi, type InstituteWithStats } from "./institutes";
import { teachersApi, type Teacher } from "./teachers";
import { studentsApi, type Student } from "./students";
import { classesApi, subjectsApi, type ClassRow, type Subject } from "./classes-subjects";
import { attendanceApi, type AttendanceRecord } from "./attendance";
import { homeworkApi, type Homework } from "./homework";
import { leaveRequestsApi, type LeaveRequest } from "./leave-requests";
import { holidaysApi, type Holiday } from "./holidays";
import { accessCodesApi, type AccessCode } from "./access-codes";
import { notificationsApi, type Notification, type NotificationPreferences } from "./notifications";
import { subscriptionsApi, paymentsApi, type Subscription, type Payment } from "./payments";
import { toast } from "sonner";

// ─────────────────────────────────────────────────────────────
// Institutes
// ─────────────────────────────────────────────────────────────
export function useInstitutes() {
  return useQuery({
    queryKey: ["institutes"],
    queryFn: institutesApi.list,
  });
}

export function useCreateInstitute() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: institutesApi.create,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["institutes"] });
      toast.success("Institute created");
    },
  });
}

// ─────────────────────────────────────────────────────────────
// Teachers
// ─────────────────────────────────────────────────────────────
export function useTeachers(instituteId?: string) {
  return useQuery({
    queryKey: ["teachers", instituteId],
    queryFn: () => teachersApi.list({ institute_id: instituteId }),
  });
}

export function useCreateTeacher() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Teacher>) => teachersApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["teachers"] });
      toast.success("Teacher added");
    },
  });
}

export function useInviteTeacher() {
  return useMutation({
    mutationFn: ({ email, institute_id }: { email: string; institute_id: string }) =>
      teachersApi.invite(email, institute_id),
    onSuccess: () => toast.success("Invitation sent"),
  });
}

// ─────────────────────────────────────────────────────────────
// Students
// ─────────────────────────────────────────────────────────────
export function useStudents(instituteId?: string, classId?: string) {
  return useQuery({
    queryKey: ["students", instituteId, classId],
    queryFn: () => studentsApi.list({ institute_id: instituteId, class_id: classId }),
  });
}

export function useCreateStudent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Student>) => studentsApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["students"] });
      toast.success("Student added");
    },
  });
}

export function useImportStudents() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (file: File) => studentsApi.import(file),
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: ["students"] });
      toast.success(`Imported ${data.success} students${data.failed ? `, ${data.failed} failed` : ""}`);
    },
  });
}

// ─────────────────────────────────────────────────────────────
// Classes + Subjects
// ─────────────────────────────────────────────────────────────
export function useClasses(instituteId?: string) {
  return useQuery({
    queryKey: ["classes", instituteId],
    queryFn: () => classesApi.list(instituteId),
  });
}

export function useSubjects(instituteId?: string) {
  return useQuery({
    queryKey: ["subjects", instituteId],
    queryFn: () => subjectsApi.list(instituteId),
  });
}

// ─────────────────────────────────────────────────────────────
// Attendance
// ─────────────────────────────────────────────────────────────
export function useAttendanceRecords(sessionId: string | null) {
  return useQuery({
    queryKey: ["attendance", "records", sessionId],
    queryFn: () => attendanceApi.listRecords(sessionId!),
    enabled: !!sessionId,
  });
}

export function useMarkAttendance() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ sessionId, records }: { sessionId: string; records: { student_id: string; status: "present" | "absent" | "late"; method?: string }[] }) =>
      attendanceApi.markAttendance(sessionId, records),
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ["attendance", "records", vars.sessionId] });
      toast.success("Attendance saved");
    },
  });
}

export function useAttendanceAnalytics(instituteId?: string) {
  return useQuery({
    queryKey: ["attendance", "analytics", instituteId],
    queryFn: () => attendanceApi.getAnalytics({ institute_id: instituteId }),
  });
}

// ─────────────────────────────────────────────────────────────
// Homework
// ─────────────────────────────────────────────────────────────
export function useHomework(classId?: string, studentId?: string) {
  return useQuery({
    queryKey: ["homework", classId, studentId],
    queryFn: () => homeworkApi.list({ class_id: classId, student_id: studentId }),
  });
}

export function useCreateHomework() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Homework>) => homeworkApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["homework"] });
      toast.success("Homework assigned");
    },
  });
}

// ─────────────────────────────────────────────────────────────
// Leave Requests
// ─────────────────────────────────────────────────────────────
export function useLeaveRequests(instituteId?: string) {
  return useQuery({
    queryKey: ["leave-requests", instituteId],
    queryFn: () => leaveRequestsApi.list({ institute_id: instituteId }),
  });
}

export function useApproveLeave() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: leaveRequestsApi.approve,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["leave-requests"] });
      toast.success("Leave approved");
    },
  });
}

export function useRejectLeave() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: leaveRequestsApi.reject,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["leave-requests"] });
      toast.info("Leave rejected");
    },
  });
}

// ─────────────────────────────────────────────────────────────
// Holidays
// ─────────────────────────────────────────────────────────────
export function useHolidays(instituteId?: string) {
  return useQuery({
    queryKey: ["holidays", instituteId],
    queryFn: () => holidaysApi.list(instituteId),
  });
}

export function useCreateHoliday() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Holiday>) => holidaysApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["holidays"] });
      toast.success("Holiday added");
    },
  });
}

// ─────────────────────────────────────────────────────────────
// Access Codes
// ─────────────────────────────────────────────────────────────
export function useAccessCodes() {
  return useQuery({
    queryKey: ["access-codes"],
    queryFn: accessCodesApi.list,
  });
}

export function useGenerateAccessCode() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (count: number) => accessCodesApi.generate(count),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["access-codes"] });
      toast.success("Access code generated");
    },
  });
}

// ─────────────────────────────────────────────────────────────
// Notifications
// ─────────────────────────────────────────────────────────────
export function useNotifications() {
  return useQuery({
    queryKey: ["notifications"],
    queryFn: notificationsApi.list,
  });
}

export function useNotificationPreferences() {
  return useQuery({
    queryKey: ["notification-preferences"],
    queryFn: notificationsApi.getPreferences,
  });
}

export function useUpdateNotificationPreferences() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (prefs: NotificationPreferences) => notificationsApi.updatePreferences(prefs),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["notification-preferences"] });
      toast.success("Preferences updated");
    },
  });
}

// ─────────────────────────────────────────────────────────────
// Subscriptions + Payments
// ─────────────────────────────────────────────────────────────
export function useSubscriptions() {
  return useQuery({
    queryKey: ["subscriptions"],
    queryFn: subscriptionsApi.list,
  });
}

export function useCreateSubscription() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { institute_id: string; plan: string }) =>
      subscriptionsApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["subscriptions"] });
      toast.success("Subscription created");
    },
  });
}

export function usePayments(instituteId?: string) {
  return useQuery({
    queryKey: ["payments", instituteId],
    queryFn: () => paymentsApi.list(instituteId),
  });
}

export function useVerifyPayment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: paymentsApi.verify,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["payments"] });
      toast.success("Payment verified");
    },
  });
}
