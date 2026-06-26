import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { StructuredData } from "@/components/seo/StructuredData";
import { SkipLink } from "@/components/seo/SkipLink";
import { PerformanceMonitor } from "@/components/seo/PerformanceMonitor";
import { PWAInstaller } from "@/components/pwa/PWAInstaller";
import { QueryProvider } from "@/components/providers/QueryProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap", // Prevent FOIT — show fallback immediately, swap when ready
  preload: true,
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false, // Mono is only used for tabular nums — don't preload
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

const SITE_URL = "https://snapclass.ai";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SnapClass AI — Modern School & Coaching Management Platform",
    template: "%s · SnapClass AI",
  },
  description:
    "AI-powered school and coaching management with face-recognition attendance, real-time dashboards, and multi-tenant institute system. Built for founders, admins, teachers, students, and parents.",
  keywords: [
    "SnapClass AI",
    "school management software",
    "coaching management platform",
    "AI attendance system",
    "face recognition attendance",
    "EdTech SaaS",
    "institute management system",
    "student attendance tracker",
    "school ERP India",
    "Razorpay subscription billing",
    "multi-tenant school software",
    "parent portal app",
  ],
  authors: [{ name: "SnapClass AI", url: SITE_URL }],
  creator: "SnapClass AI",
  publisher: "SnapClass AI",
  applicationName: "SnapClass AI",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  formatDetection: { email: false, address: false, telephone: false },
  alternates: {
    canonical: "/",
    languages: { "en-IN": "/", en: "/" },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "SnapClass AI",
    title: "SnapClass AI — Modern School & Coaching Management Platform",
    description:
      "AI-powered attendance, real-time dashboards, and multi-tenant system. Premium SaaS for schools and coaching institutes across India.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SnapClass AI — Modern School & Coaching Management Platform",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@snapclassai",
    creator: "@snapclassai",
    title: "SnapClass AI — Modern School & Coaching Management Platform",
    description:
      "AI-powered attendance, real-time dashboards, and multi-tenant system for schools and coaching institutes.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  category: "education",
  other: {
    "google-site-verification": "google-site-verification-token-here",
    "msapplication-TileColor": "#10b981",
    "theme-color": "#10b981",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* Preconnect to critical origins — speeds up font + asset loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://snapclass.ai" />

        {/* Structured data for SEO rich results */}
        <StructuredData />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        <SkipLink />
        <div id="main-content">
          <QueryProvider>{children}</QueryProvider>
        </div>
        <PerformanceMonitor />
        <Toaster position="top-right" richColors closeButton />
        <PWAInstaller />
      </body>
    </html>
  );
}
