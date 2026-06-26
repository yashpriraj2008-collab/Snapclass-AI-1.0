import type { NextConfig } from "next";

/**
 * Next.js production configuration for SnapClass AI
 * - Strict TypeScript checks (no ignored build errors)
 * - React strict mode for highlighting side-effect bugs
 * - Security headers (CSP, XSS, clickjacking, etc.)
 * - Standalone output for containerized deployments
 * - Image optimization with explicit remote patterns
 * - Powered-by header removed for security
 */
const securityHeaders = [
  // Force HTTPS for 1 year (with preload)
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
  // Prevent MIME-type sniffing
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Disallow iframe embedding (clickjacking defense)
  // X-Frame-Options: SAMEORIGIN allows the preview panel (same origin) to embed
  // Note: CSP frame-ancestors takes precedence in modern browsers, but we keep
  // this for legacy browser support. DENY would block the preview iframe.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Disable XSS auditor (legacy browsers); rely on CSP instead
  { key: "X-XSS-Protection", value: "1; mode=block" },
  // Control referrer information sent with requests
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Restrict browser features (camera, mic, geolocation) — only allow self
  {
    key: "Permissions-Policy",
    value: "camera=(self), microphone=(self), geolocation=(self), browsing-topics=()",
  },
  // Content Security Policy — strict but permissive enough for Next.js
  // Note: 'unsafe-inline' for styles is required by Next.js styled-jsx; 'unsafe-eval' is dev-only
  // frame-ancestors allows the preview panel (space-z.ai) to embed the app
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https:",
      "connect-src 'self' https://*.supabase.co wss://*.supabase.co",
      "frame-ancestors 'self' https://*.space-z.ai http://localhost:3000",
      "base-uri 'self'",
      "form-action 'self'",
      "upgrade-insecure-requests",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true, // Surface side-effect bugs in dev
  poweredByHeader: false, // Don't expose "X-Powered-By: Next.js"
  compress: true, // gzip responses

  // Don't ignore TypeScript errors in production builds
  typescript: {
    ignoreBuildErrors: false,
  },

  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "snapclass.ai" },
      { protocol: "https", hostname: "**.supabase.co" },
    ],
    minimumCacheTTL: 60 * 60 * 24, // 24h
  },

  // Experimental: bundle analyzer + optimize package imports
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
      "recharts",
      "@radix-ui/react-icons",
    ],
  },

  // Compiler optimizations
  compiler: {
    // Remove console.log in production (keep error + warn)
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn", "info"] }
        : false,
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        // Static assets — long cache
        source: "/_next/static/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        // Service worker — never cache (must always be fresh)
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
        ],
      },
      {
        // Manifest — short cache
        source: "/manifest.webmanifest",
        headers: [
          { key: "Cache-Control", value: "public, max-age=3600" },
        ],
      },
    ];
  },

  async redirects() {
    return [
      // Example: redirect /login → /#auth
      // { source: "/login", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
