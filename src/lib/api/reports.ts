import { api } from "./client";

export const reportsApi = {
  generate: (params: {
    type: string;
    scope?: string;
    format: "pdf" | "excel" | "csv" | "print" | "email" | "share";
    institute_id?: string;
    from?: string;
    to?: string;
  }) => {
    if (params.format === "pdf" || params.format === "excel" || params.format === "csv") {
      // Return as blob for download
      const q = new URLSearchParams({
        type: params.type,
        format: params.format,
        ...(params.institute_id ? { institute_id: params.institute_id } : {}),
        ...(params.from ? { from: params.from } : {}),
        ...(params.to ? { to: params.to } : {}),
      });
      return fetch(`/api/reports?${q}`).then((res) => res.blob());
    }
    return api.post<{ success: boolean; url?: string }>(
      "/reports",
      params
    );
  },
};
