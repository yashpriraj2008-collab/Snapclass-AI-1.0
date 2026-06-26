import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import crypto from "crypto";

// Verify Razorpay payment signature
export async function POST(request: NextRequest) {
  const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = await request.json();

  // Verify signature
  const body = `${razorpay_order_id}|${razorpay_payment_id}`;
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET ?? "")
    .update(body)
    .digest("hex");

  if (expectedSignature !== razorpay_signature) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();

  // Record payment
  const { error } = await supabase.from("payments").insert({
    razorpay_payment_id,
    amount: 0, // fetched from order
    currency: "INR",
    method: "razorpay",
    status: "captured",
    captured_at: new Date().toISOString(),
  });

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  return NextResponse.json({ success: true });
}
