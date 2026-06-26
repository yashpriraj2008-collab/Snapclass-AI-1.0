import { api } from "./client";

export interface AccessCode {
  id: string;
  code: string;
  institute_id: string | null;
  status: "unused" | "used" | "expired";
  used_by: string | null;
  used_at: string | null;
  expires_at: string | null;
  created_at: string;
}

export const accessCodesApi = {
  list: () => api.get<AccessCode[]>("/access-codes"),
  generate: (count: number = 1) =>
    api.post<AccessCode[]>("/access-codes", { count }),
  markUsed: (code: string, institute_id: string) =>
    api.patch<{ success: boolean }>("/access-codes", { code, institute_id }),
};
