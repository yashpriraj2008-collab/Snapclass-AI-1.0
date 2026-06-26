import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const instituteId = url.searchParams.get("institute_id");
  const from = url.searchParams.get("from");
  const to = url.searchParams.get("to");

  const supabase = await createSupabaseServerClient();

  let query = supabase.from("attendance_records").select("status, marked_at, session_id");
  if (from) query = query.gte("marked_at", from);
  if (to) query = query.lte("marked_at", to);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const records = data ?? [];
  const present = records.filter((r: { status: string }) => r.status === "present").length;
  const absent = records.filter((r: { status: string }) => r.status === "absent").length;
  const late = records.filter((r: { status: string }) => r.status === "late").length;
  const total = records.length;
  const avgAttendance = total > 0 ? Math.round(((present + late) / total) * 1000) / 10 : 0;

  return NextResponse.json({
    avg_attendance: avgAttendance,
    present_count: present,
    absent_count: absent,
    late_count: late,
    weekly_trend: [],
    class_wise: [],
  });
}
