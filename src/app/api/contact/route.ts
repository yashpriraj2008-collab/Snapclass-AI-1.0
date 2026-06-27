import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const body = await request.json();

  // Validate required fields
  const { full_name, email, subject, message } = body;
  if (!full_name || !email || !subject || !message) {
    return NextResponse.json(
      { error: "Missing required fields: full_name, email, subject, message" },
      { status: 400 }
    );
  }

  // Check if Supabase is configured
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const isConfigured = supabaseUrl && !supabaseUrl.includes("placeholder");

  if (!isConfigured) {
    // Demo mode — accept and return success
    return NextResponse.json({
      success: true,
      message: "Message received (demo mode). In production, this saves to the contact_messages table.",
    });
  }

  // Production mode — save to database
  const supabase = await createSupabaseServerClient();

  const { data, error } = await supabase
    .from("contact_messages")
    .insert({
      name: full_name,
      full_name: full_name,
      institute_name: body.institute_name || null,
      email,
      phone: body.phone || null,
      inquiry_type: body.inquiry_type || "General Question",
      student_count: body.student_count || null,
      preferred_contact: body.preferred_contact || null,
      subject,
      message,
      status: "new",
      source: "landing_contact_form",
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // In production, also send email notification to hello@snapclass.ai
  // via Resend or similar service

  return NextResponse.json({ success: true, id: data.id });
}
