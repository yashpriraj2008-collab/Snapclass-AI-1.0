import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SnapClass AI — School & Coaching Management Platform",
    short_name: "SnapClass AI",
    description:
      "AI-powered school and coaching management with face-recognition attendance, real-time dashboards, and multi-tenant institute system.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#fafaf9",
    theme_color: "#10b981",
    categories: ["education", "business", "productivity"],
    lang: "en-IN",
    dir: "ltr",
    scope: "/",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Founder Dashboard",
        short_name: "Founder",
        url: "/?role=founder",
        description: "Open the founder dashboard",
      },
      {
        name: "Admin Portal",
        short_name: "Admin",
        url: "/?role=admin",
        description: "Open the admin portal",
      },
      {
        name: "Teacher App",
        short_name: "Teacher",
        url: "/?role=teacher",
        description: "Open the teacher app",
      },
      {
        name: "Student Portal",
        short_name: "Student",
        url: "/?role=student",
        description: "Open the student portal",
      },
    ],
  };
}
