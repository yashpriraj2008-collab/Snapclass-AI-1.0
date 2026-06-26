import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("subscriptions").select("*").order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const { institute_id, plan } = await request.json();
  const supabase = await createSupabaseServerClient();

  // In production, create Razorpay subscription here
  // const razorpay = new Razorpay({ key_id, key_secret });
  // const rzpSubscription = await razorpay.subscriptions.create({ ... });

  const { data, error } = await supabase
    .from("subscriptions")
    .insert({
      institute_id,
      plan,
      status: "trialing",
      current_period_start: new Date().toISOString(),
      current_period_end: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  return NextResponse.json({
    ...data,
    razorpay_order_id: `order_${Date.now()}`,
    amount: plan === "starter" ? 299900 : plan === "growth" ? 899900 : plan === "scale" ? 2499900 : 0,
  }, { status: 201 });
}
