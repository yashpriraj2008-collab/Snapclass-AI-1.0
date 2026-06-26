import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: profile } = await supabase
    .from("user_profiles")
    .select("settings")
    .eq("user_id", user.id)
    .single();

  const prefs = profile?.settings?.notification_prefs ?? {
    channels: { email: true, sms: false, whatsapp: true, push: true },
    events: {
      absence: { email: true, sms: true, whatsapp: true, push: true },
      "low-att": { email: true, sms: false, whatsapp: true, push: false },
      holiday: { email: true, sms: false, whatsapp: true, push: true },
      exam: { email: true, sms: true, whatsapp: true, push: true },
      fees: { email: true, sms: true, whatsapp: true, push: false },
      payment: { email: true, sms: true, whatsapp: false, push: true },
    },
  };

  return NextResponse.json(prefs);
}

export async function PATCH(request: NextRequest) {
  const body = await request.json();
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { error } = await supabase
    .from("user_profiles")
    .update({ settings: { notification_prefs: body } })
    .eq("user_id", user.id);

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ success: true });
}
