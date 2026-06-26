import { api } from "./client";

export interface Student {
  id: string;
  institute_id: string;
  roll_no: string;
  name: string;
  email: string;
  class_id: string;
  attendance_rate: number;
  performance: number;
  status: "active" | "at_risk" | "excellent";
  created_at: string;
}

export const studentsApi = {
  list: (params?: { institute_id?: string; class_id?: string }) => {
    const q = new URLSearchParams();
    if (params?.institute_id) q.set("institute_id", params.institute_id);
    if (params?.class_id) q.set("class_id", params.class_id);
    const qs = q.toString();
    return api.get<Student[]>(`/students${qs ? `?${qs}` : ""}`);
  },
  get: (id: string) => api.get<Student>(`/students/${id}`),
  create: (data: Partial<Student>) => api.post<Student>("/students", data),
  update: (id: string, data: Partial<Student>) =>
    api.patch<Student>(`/students/${id}`, data),
  delete: (id: string) => api.delete<{ success: boolean }>(`/students/${id}`),
  import: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.upload<{ success: number; failed: number }>(
      "/students/import",
      formData
    );
  },
};
