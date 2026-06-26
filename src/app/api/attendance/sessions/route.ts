import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const classId = url.searchParams.get("class_id");
  const date = url.searchParams.get("date");
  const supabase = await createSupabaseServerClient();
  let query = supabase.from("attendance_sessions").select("*");
  if (classId) query = query.eq("class_id", classId);
  if (date) query = query.eq("session_date", date);
  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("attendance_sessions").insert(body).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data, { status: 201 });
}
