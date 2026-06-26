import { api } from "./client";

export interface AttendanceSession {
  id: string;
  institute_id: string;
  class_id: string;
  subject_id: string;
  teacher_id: string;
  session_date: string;
  start_time: string;
  end_time: string;
  method: "manual" | "ai" | "qr" | "self";
  status: "upcoming" | "in_progress" | "completed";
}

export interface AttendanceRecord {
  id: string;
  session_id: string;
  student_id: string;
  student_name?: string;
  roll_no?: string;
  status: "present" | "absent" | "late";
  method: "manual" | "ai" | "qr" | "self";
  confidence?: number;
  marked_at: string;
}

export const attendanceApi = {
  // Sessions
  listSessions: (params?: { class_id?: string; date?: string }) => {
    const q = new URLSearchParams();
    if (params?.class_id) q.set("class_id", params.class_id);
    if (params?.date) q.set("date", params.date);
    return api.get<AttendanceSession[]>(
      `/attendance/sessions${q.toString() ? `?${q}` : ""}`
    );
  },
  createSession: (data: Partial<AttendanceSession>) =>
    api.post<AttendanceSession>("/attendance/sessions", data),

  // Records
  listRecords: (sessionId: string) =>
    api.get<AttendanceRecord[]>(`/attendance/records?session_id=${sessionId}`),
  markAttendance: (sessionId: string, records: { student_id: string; status: "present" | "absent" | "late"; method?: string }[]) =>
    api.post<{ success: boolean }>("/attendance/records", { session_id: sessionId, records }),
  updateRecord: (recordId: string, status: "present" | "absent" | "late") =>
    api.patch<AttendanceRecord>(`/attendance/records/${recordId}`, { status }),

  // QR
  generateQR: (sessionId: string) =>
    api.get<{ qr_code: string; expires_at: string }>(`/attendance/qr?session_id=${sessionId}`),
  verifyQR: (sessionId: string, studentId: string) =>
    api.post<{ success: boolean }>("/attendance/qr", { session_id: sessionId, student_id: studentId }),

  // Self-attendance
  selfMark: (sessionId: string, reason: string) =>
    api.post<{ success: boolean }>("/attendance/self", { session_id: sessionId, reason }),
  approveSelf: (recordId: string) =>
    api.patch<{ success: boolean }>("/attendance/self", { record_id: recordId, status: "approved" }),
  rejectSelf: (recordId: string) =>
    api.patch<{ success: boolean }>("/attendance/self", { record_id: recordId, status: "rejected" }),

  // Analytics
  getAnalytics: (params: { institute_id?: string; from?: string; to?: string }) => {
    const q = new URLSearchParams();
    if (params.institute_id) q.set("institute_id", params.institute_id);
    if (params.from) q.set("from", params.from);
    if (params.to) q.set("to", params.to);
    return api.get<{
      avg_attendance: number;
      present_count: number;
      absent_count: number;
      late_count: number;
      weekly_trend: { week: string; rate: number }[];
      class_wise: { class_id: string; attendance: number }[];
    }>(`/attendance/analytics${q.toString() ? `?${q}` : ""}`);
  },
};
