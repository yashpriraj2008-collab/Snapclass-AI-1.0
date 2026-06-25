import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://snapclass.ai";
  const lastModified = new Date();

  const staticRoutes = [
    { url: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { url: "/#features", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/#how", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/#ai-demo", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/#pricing", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/#faq", priority: 0.8, changeFrequency: "monthly" as const },
  ];

  return staticRoutes.map((r) => ({
    url: baseUrl + r.url,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
