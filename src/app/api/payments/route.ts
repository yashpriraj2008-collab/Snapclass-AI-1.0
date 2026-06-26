import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const instituteId = url.searchParams.get("institute_id");
  const supabase = await createSupabaseServerClient();
  let query = supabase.from("payments").select("*").order("created_at", { ascending: false });
  if (instituteId) query = query.eq("institute_id", instituteId);
  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
