import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// GET records for a session
export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const sessionId = url.searchParams.get("session_id");
  if (!sessionId) return NextResponse.json({ error: "session_id required" }, { status: 400 });

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("attendance_records")
    .select("*, students(name, roll_no)")
    .eq("session_id", sessionId);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Flatten student data
  const records = data?.map((r: { students?: { name: string; roll_no: string }; [k: string]: unknown }) => ({
    ...r,
    student_name: r.students?.name,
    roll_no: r.students?.roll_no,
  })) ?? [];

  return NextResponse.json(records);
}

// POST bulk mark attendance
export async function POST(request: NextRequest) {
  const { session_id, records } = await request.json();
  if (!session_id || !Array.isArray(records)) {
    return NextResponse.json({ error: "session_id and records[] required" }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();

  // Upsert each record (insert or update if exists)
  const insertData = records.map((r: { student_id: string; status: string; method?: string }) => ({
    session_id,
    student_id: r.student_id,
    status: r.status,
    method: r.method || "manual",
    marked_at: new Date().toISOString(),
  }));

  const { error } = await supabase
    .from("attendance_records")
    .upsert(insertData, { onConflict: "session_id,student_id" });

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  // Update session status to completed
  await supabase
    .from("attendance_sessions")
    .update({ status: "completed", end_time: new Date().toISOString() })
    .eq("id", session_id);

  return NextResponse.json({ success: true });
}
