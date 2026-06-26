import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/**
 * OAuth callback handler — exchanges the code for a session.
 * Google OAuth redirects here after the user signs in.
 */
export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const next = requestUrl.searchParams.get("next") ?? "/dashboard";

  if (code) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(new URL(next, requestUrl.origin));
    }
    console.error("[Auth] OAuth exchange failed:", error.message);
  }

  // Redirect to auth page on error
  return NextResponse.redirect(new URL("/auth?error=oauth", requestUrl.origin));
}
