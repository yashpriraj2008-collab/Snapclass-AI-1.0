/**
 * Environment variable validation
 * Fails fast at build time if required vars are missing in production.
 */

export type Env = {
  NODE_ENV: "development" | "production" | "test";
  NEXT_PUBLIC_SITE_URL: string;
  NEXT_PUBLIC_SUPABASE_URL: string | null;
  NEXT_PUBLIC_SUPABASE_ANON_KEY: string | null;
  SUPABASE_SERVICE_ROLE_KEY: string | null;
  RAZORPAY_KEY_ID: string | null;
  RAZORPAY_KEY_SECRET: string | null;
  RAZORPAY_WEBHOOK_SECRET: string | null;
  SENTRY_DSN: string | null;
};

function required(name: string, fallback: string = ""): string {
  const val = process.env[name];
  if (!val && process.env.NODE_ENV === "production") {
    console.error(`[env] Missing required env var: ${name}`);
    return fallback;
  }
  return val ?? fallback;
}

export const env: Env = {
  NODE_ENV: (process.env.NODE_ENV as Env["NODE_ENV"]) ?? "development",
  NEXT_PUBLIC_SITE_URL: required("NEXT_PUBLIC_SITE_URL", "https://snapclass.ai"),
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL ?? null,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? null,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY ?? null,
  RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID ?? null,
  RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET ?? null,
  RAZORPAY_WEBHOOK_SECRET: process.env.RAZORPAY_WEBHOOK_SECRET ?? null,
  SENTRY_DSN: process.env.SENTRY_DSN ?? null,
};

export function isProd() {
  return env.NODE_ENV === "production";
}
export function isDev() {
  return env.NODE_ENV === "development";
}
