import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// Student self-marks attendance
export async function POST(request: NextRequest) {
  const { session_id, reason } = await request.json();
  const supabase = await createSupabaseServerClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // Get student record for this user
  const { data: student } = await supabase
    .from("students")
    .select("id, institute_id")
    .eq("user_id", user.id)
    .single();
  if (!student) return NextResponse.json({ error: "Student profile not found" }, { status: 404 });

  const { error } = await supabase.from("attendance_records").upsert({
    session_id,
    student_id: student.id,
    status: "present",
    method: "self",
    marked_at: new Date().toISOString(),
  }, { onConflict: "session_id,student_id" });

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ success: true });
}

// Admin approves/rejects self-attendance
export async function PATCH(request: NextRequest) {
  const { record_id, status } = await request.json();
  const supabase = await createSupabaseServerClient();

  const { error } = await supabase
    .from("attendance_records")
    .update({ status: status === "approved" ? "present" : "absent" })
    .eq("id", record_id);

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ success: true });
}
