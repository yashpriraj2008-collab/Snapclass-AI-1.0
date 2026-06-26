import { api } from "./client";

export interface Notification {
  id: string;
  user_id: string;
  type: string;
  title: string;
  body: string;
  channel: "email" | "sms" | "whatsapp" | "push";
  status: "pending" | "delivered" | "failed" | "read";
  sent_at: string;
  created_at: string;
}

export interface NotificationPreferences {
  channels: { email: boolean; sms: boolean; whatsapp: boolean; push: boolean };
  events: Record<string, { email: boolean; sms: boolean; whatsapp: boolean; push: boolean }>;
}

export const notificationsApi = {
  list: () => api.get<Notification[]>("/notifications"),
  send: (data: {
    user_ids: string[];
    channel: "email" | "sms" | "whatsapp" | "push";
    type: string;
    title: string;
    body: string;
  }) => api.post<{ success: number; failed: number }>("/notifications/send", data),
  getPreferences: () =>
    api.get<NotificationPreferences>("/notifications/preferences"),
  updatePreferences: (prefs: NotificationPreferences) =>
    api.patch<{ success: boolean }>("/notifications/preferences", prefs),
};
