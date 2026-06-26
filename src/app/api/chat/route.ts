import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import ZAI from "z-ai-web-dev-sdk";

export async function POST(request: NextRequest) {
  const { message, history = [] } = await request.json();

  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  let context = "";
  if (user) {
    const { data: profile } = await supabase
      .from("user_profiles")
      .select("*")
      .eq("user_id", user.id)
      .single();
    if (profile) {
      context = `User context: Role=${profile.role}, Email=${profile.email}`;
      if (profile.role === "student") {
        const { data: student } = await supabase
          .from("students")
          .select("attendance_rate, performance")
          .eq("user_id", user.id)
          .single();
        if (student) {
          context += `, Attendance=${student.attendance_rate}%, Performance=${student.performance}%`;
        }
      }
    }
  }

  const systemPrompt = `You are SnapBot, an AI teaching assistant for SnapClass AI — a school and coaching management platform.
Help users with attendance, performance, reports, homework, and student insights.
Be concise, friendly, and actionable. Use markdown for formatting.

${context}`;

  try {
    const zai = await ZAI.create();
    const response = await zai.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        ...history.map((h: { role: string; text: string }) => ({ role: h.role, content: h.text })),
        { role: "user", content: message },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    return NextResponse.json({
      reply: response.choices[0]?.message?.content ?? "I'm not sure how to help with that.",
    });
  } catch (error) {
    console.error("[Chat] AI error:", error);
    // Fallback response
    return NextResponse.json({
      reply: "I can help with attendance, performance, reports, and student insights. Could you rephrase your question?",
    });
  }
}
