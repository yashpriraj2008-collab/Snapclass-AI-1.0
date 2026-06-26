import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// CSV bulk import — parses CSV and inserts students
export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const file = formData.get("file") as File;
  if (!file) return NextResponse.json({ error: "No file provided" }, { status: 400 });

  const text = await file.text();
  const lines = text.split("\n").filter((l) => l.trim());
  if (lines.length < 2) return NextResponse.json({ error: "CSV is empty" }, { status: 400 });

  const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
  const rows = lines.slice(1).map((line) => {
    const values = line.split(",").map((v) => v.trim());
    const row: Record<string, string> = {};
    headers.forEach((h, i) => { row[h] = values[i] ?? ""; });
    return row;
  });

  const students = rows.map((r) => ({
    roll_no: r.roll_no || r.rollno || "",
    name: r.name || "",
    email: r.email || "",
    class_id: r.class_id || r.classid || null,
    institute_id: r.institute_id || r.instituteid || null,
  })).filter((s) => s.roll_no && s.name);

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("students").insert(students);

  if (error) {
    return NextResponse.json({ success: 0, failed: students.length, error: error.message }, { status: 400 });
  }

  return NextResponse.json({ success: students.length, failed: 0 });
}
