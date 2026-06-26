import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { data, error } = await supabase.from("notifications").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(50);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const { user_ids, channel, type, title, body } = await request.json();
  const supabase = await createSupabaseServerClient();

  // Insert notification records
  const notifications = user_ids.map((uid: string) => ({ user_id: uid, channel, type, title, body, status: "pending" }));
  const { error } = await supabase.from("notifications").insert(notifications);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  // In production, trigger email/SMS/WhatsApp/push here
  // For now, mark as delivered
  return NextResponse.json({ success: user_ids.length, failed: 0 });
}
