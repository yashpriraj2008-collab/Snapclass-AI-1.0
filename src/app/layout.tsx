import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SnapClass AI — Modern School & Coaching Management Platform",
  description:
    "AI-powered school and coaching management with face-recognition attendance, real-time dashboards, and multi-tenant institute system. Built for founders, admins, teachers, and students.",
  keywords: [
    "SnapClass AI",
    "school management",
    "coaching management",
    "AI attendance",
    "face recognition attendance",
    "EdTech",
    "SaaS",
    "institute management",
  ],
  authors: [{ name: "SnapClass AI" }],
  openGraph: {
    title: "SnapClass AI — Modern School & Coaching Management",
    description:
      "AI-powered attendance, real-time dashboards, and multi-tenant system. Premium SaaS for schools and coaching institutes.",
    siteName: "SnapClass AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SnapClass AI — Modern School & Coaching Management",
    description:
      "AI-powered attendance, real-time dashboards, and multi-tenant system.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
