import { api } from "./client";

export interface LeaveRequest {
  id: string;
  institute_id: string;
  student_id: string;
  student_name?: string;
  leave_type: "medical" | "family" | "personal" | "other";
  from_date: string;
  to_date: string;
  reason: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
}

export const leaveRequestsApi = {
  list: (params?: { institute_id?: string; student_id?: string }) => {
    const q = new URLSearchParams();
    if (params?.institute_id) q.set("institute_id", params.institute_id);
    if (params?.student_id) q.set("student_id", params.student_id);
    return api.get<LeaveRequest[]>(`/leave-requests${q.toString() ? `?${q}` : ""}`);
  },
  create: (data: Partial<LeaveRequest>) =>
    api.post<LeaveRequest>("/leave-requests", data),
  approve: (id: string) =>
    api.patch<{ success: boolean }>(`/leave-requests/${id}`, { status: "approved" }),
  reject: (id: string) =>
    api.patch<{ success: boolean }>(`/leave-requests/${id}`, { status: "rejected" }),
};
