import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// Generate QR code for session
export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const sessionId = url.searchParams.get("session_id");
  if (!sessionId) return NextResponse.json({ error: "session_id required" }, { status: 400 });

  // Generate a unique QR token
  const qrToken = `${sessionId}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000).toISOString(); // 5 min

  return NextResponse.json({
    qr_code: qrToken,
    expires_at: expiresAt,
    session_id: sessionId,
  });
}

// Verify QR check-in
export async function POST(request: NextRequest) {
  const { session_id, student_id } = await request.json();
  if (!session_id || !student_id) {
    return NextResponse.json({ error: "session_id and student_id required" }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();

  // Check session is active
  const { data: session } = await supabase
    .from("attendance_sessions")
    .select("*")
    .eq("id", session_id)
    .single();
  if (!session) return NextResponse.json({ error: "Session not found" }, { status: 404 });
  if (session.status === "completed") {
    return NextResponse.json({ error: "Session already completed" }, { status: 400 });
  }

  // Mark attendance
  const { error } = await supabase.from("attendance_records").upsert({
    session_id,
    student_id,
    status: "present",
    method: "qr",
    marked_at: new Date().toISOString(),
  }, { onConflict: "session_id,student_id" });

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ success: true });
}
