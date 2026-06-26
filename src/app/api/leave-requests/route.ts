import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("leave_requests").select("*, students(name, roll_no)").order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  const requests = data?.map((r: { students?: { name: string; roll_no: string }; [k: string]: unknown }) => ({
    ...r,
    student_name: r.students?.name,
    roll_no: r.students?.roll_no,
  })) ?? [];
  return NextResponse.json(requests);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("leave_requests").insert(body).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data, { status: 201 });
}
