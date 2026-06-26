import { api } from "./client";

export interface Subscription {
  id: string;
  institute_id: string;
  plan: "starter" | "growth" | "scale" | "enterprise";
  status: "trialing" | "active" | "past_due" | "canceled";
  razorpay_subscription_id: string;
  current_period_start: string;
  current_period_end: string;
  created_at: string;
}

export interface Payment {
  id: string;
  institute_id: string;
  razorpay_payment_id: string;
  amount: number;
  currency: string;
  method: string;
  status: "captured" | "failed" | "refunded" | "pending";
  captured_at: string;
  created_at: string;
}

export const subscriptionsApi = {
  list: () => api.get<Subscription[]>("/subscriptions"),
  get: (id: string) => api.get<Subscription>(`/subscriptions/${id}`),
  create: (data: { institute_id: string; plan: string }) =>
    api.post<Subscription & { razorpay_order_id: string; amount: number }>(
      "/subscriptions",
      data
    ),
  cancel: (id: string) =>
    api.patch<{ success: boolean }>(`/subscriptions/${id}/cancel`, {}),
};

export const paymentsApi = {
  list: (instituteId?: string) =>
    api.get<Payment[]>(`/payments${instituteId ? `?institute_id=${instituteId}` : ""}`),
  verify: (data: {
    razorpay_payment_id: string;
    razorpay_order_id: string;
    razorpay_signature: string;
  }) => api.post<{ success: boolean }>("/payments/razorpay/verify", data),
  refund: (paymentId: string) =>
    api.post<{ success: boolean }>("/payments/refund", { payment_id: paymentId }),
};
