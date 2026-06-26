import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// Razorpay webhook handler
export async function POST(request: NextRequest) {
  const body = await request.json();
  const event = body.event;
  const supabase = await createSupabaseServerClient();

  switch (event) {
    case "payment.captured":
      await supabase
        .from("payments")
        .update({ status: "captured", captured_at: new Date().toISOString() })
        .eq("razorpay_payment_id", body.payload.payment.entity.id);
      break;
    case "payment.failed":
      await supabase
        .from("payments")
        .update({ status: "failed" })
        .eq("razorpay_payment_id", body.payload.payment.entity.id);
      break;
    case "subscription.activated":
      await supabase
        .from("subscriptions")
        .update({ status: "active" })
        .eq("razorpay_subscription_id", body.payload.subscription.entity.id);
      break;
  }

  return NextResponse.json({ received: true });
}
