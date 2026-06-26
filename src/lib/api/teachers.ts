import { api } from "./client";

export interface Teacher {
  id: string;
  institute_id: string;
  name: string;
  email: string;
  phone: string;
  subjects: string[];
  classes: string[];
  attendance_rate: number;
  status: "active" | "invited" | "paused";
  created_at: string;
}

export const teachersApi = {
  list: (params?: { institute_id?: string }) =>
    api.get<Teacher[]>(`/teachers${params?.institute_id ? `?institute_id=${params.institute_id}` : ""}`),
  get: (id: string) => api.get<Teacher>(`/teachers/${id}`),
  create: (data: Partial<Teacher>) => api.post<Teacher>("/teachers", data),
  update: (id: string, data: Partial<Teacher>) =>
    api.patch<Teacher>(`/teachers/${id}`, data),
  delete: (id: string) => api.delete<{ success: boolean }>(`/teachers/${id}`),
  invite: (email: string, institute_id: string) =>
    api.post<{ success: boolean }>("/teachers/invite", { email, institute_id }),
};
