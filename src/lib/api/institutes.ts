import { api } from "./client";

export interface Institute {
  id: string;
  name: string;
  city: string;
  state: string;
  admin_email: string;
  plan: "starter" | "growth" | "scale" | "enterprise";
  status: "active" | "trial" | "past_due" | "churned";
  mrr: number;
  logo_color: string;
  created_at: string;
}

export interface InstituteWithStats extends Institute {
  student_count: number;
  teacher_count: number;
  class_count: number;
  avg_attendance: number;
}

export const institutesApi = {
  list: () => api.get<InstituteWithStats[]>("/institutes"),
  get: (id: string) => api.get<Institute>(`/institutes/${id}`),
  create: (data: Partial<Institute>) => api.post<Institute>("/institutes", data),
  update: (id: string, data: Partial<Institute>) =>
    api.patch<Institute>(`/institutes/${id}`, data),
  delete: (id: string) => api.delete<{ success: boolean }>(`/institutes/${id}`),
};
