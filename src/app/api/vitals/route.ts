import { NextRequest, NextResponse } from "next/server";

// Receive Web Vitals from the browser
export async function POST(request: NextRequest) {
  const vital = await request.json();

  // In production, send to analytics (Sentry, Datadog, etc.)
  if (process.env.NODE_ENV === "production") {
    console.info("[Web Vital]", vital);
  }

  return NextResponse.json({ received: true });
}
