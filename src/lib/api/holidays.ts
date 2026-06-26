import { api } from "./client";

export interface Holiday {
  id: string;
  institute_id: string;
  name: string;
  holiday_date: string;
  type: "national" | "religious" | "festival" | "institute";
  created_at: string;
}

export const holidaysApi = {
  list: (instituteId?: string) =>
    api.get<Holiday[]>(`/holidays${instituteId ? `?institute_id=${instituteId}` : ""}`),
  create: (data: Partial<Holiday>) => api.post<Holiday>("/holidays", data),
  delete: (id: string) => api.delete<{ success: boolean }>(`/holidays/${id}`),
};
