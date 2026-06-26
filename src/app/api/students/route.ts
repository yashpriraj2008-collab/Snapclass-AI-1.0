import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const instituteId = url.searchParams.get("institute_id");
  const classId = url.searchParams.get("class_id");
  const supabase = await createSupabaseServerClient();
  let query = supabase.from("students").select("*").order("created_at", { ascending: false });
  if (instituteId) query = query.eq("institute_id", instituteId);
  if (classId) query = query.eq("class_id", classId);
  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("students").insert(body).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data, { status: 201 });
}
