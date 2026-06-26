import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient, requireRole } from "@/lib/supabase/server";

export async function GET() {
  try {
    await requireRole("founder", "super_admin");
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.from("access_codes").select("*").order("created_at", { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireRole("founder", "super_admin");
    const { count = 1 } = await request.json();
    const supabase = await createSupabaseServerClient();

    // Generate codes
    const codes = Array.from({ length: count }, () => {
      const prefix = "SC";
      const random = Math.random().toString(36).slice(2, 10).toUpperCase();
      return {
        code: `${prefix}-${random}`,
        status: "unused",
        expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      };
    });

    const { data, error } = await supabase.from("access_codes").insert(codes).select();
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json(data, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    await requireRole("founder", "super_admin");
    const { code, institute_id } = await request.json();
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase
      .from("access_codes")
      .update({ status: "used", institute_id, used_at: new Date().toISOString() })
      .eq("code", code);
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
