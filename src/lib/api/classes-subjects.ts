import { api } from "./client";

export interface ClassRow {
  id: string;
  institute_id: string;
  name: string;
  grade: string;
  class_teacher_id: string;
  avg_attendance: number;
  created_at: string;
}

export interface Subject {
  id: string;
  institute_id: string;
  name: string;
  teacher_id: string;
  color: string;
  avg_attendance: number;
}

export const classesApi = {
  list: (instituteId?: string) =>
    api.get<ClassRow[]>(`/classes${instituteId ? `?institute_id=${instituteId}` : ""}`),
  create: (data: Partial<ClassRow>) => api.post<ClassRow>("/classes", data),
  update: (id: string, data: Partial<ClassRow>) =>
    api.patch<ClassRow>(`/classes/${id}`, data),
  delete: (id: string) => api.delete<{ success: boolean }>(`/classes/${id}`),
};

export const subjectsApi = {
  list: (instituteId?: string) =>
    api.get<Subject[]>(`/subjects${instituteId ? `?institute_id=${instituteId}` : ""}`),
  create: (data: Partial<Subject>) => api.post<Subject>("/subjects", data),
  update: (id: string, data: Partial<Subject>) =>
    api.patch<Subject>(`/subjects/${id}`, data),
  delete: (id: string) => api.delete<{ success: boolean }>(`/subjects/${id}`),
};
