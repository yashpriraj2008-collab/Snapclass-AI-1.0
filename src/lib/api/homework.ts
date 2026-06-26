import { api } from "./client";

export interface Homework {
  id: string;
  institute_id: string;
  class_id: string;
  subject_id: string;
  teacher_id: string;
  title: string;
  description: string;
  due_at: string;
  status: "pending" | "overdue" | "graded";
  submissions_count: number;
  total_count: number;
  created_at: string;
}

export const homeworkApi = {
  list: (params?: { class_id?: string; student_id?: string }) => {
    const q = new URLSearchParams();
    if (params?.class_id) q.set("class_id", params.class_id);
    if (params?.student_id) q.set("student_id", params.student_id);
    return api.get<Homework[]>(`/homework${q.toString() ? `?${q}` : ""}`);
  },
  create: (data: Partial<Homework>) => api.post<Homework>("/homework", data),
  update: (id: string, data: Partial<Homework>) =>
    api.patch<Homework>(`/homework/${id}`, data),
  delete: (id: string) => api.delete<{ success: boolean }>(`/homework/${id}`),
  submit: (id: string, file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.upload<{ success: boolean }>(`/homework/${id}/submit`, formData);
  },
};
