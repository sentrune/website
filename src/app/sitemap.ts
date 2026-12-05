import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";

export const dynamic = "force-static";

const routes = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/product/", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/how-it-works/", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/features/", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/security/", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/pricing/", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/early-access/", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/changelog/", priority: 0.6, changeFrequency: "weekly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-05T00:00:00Z");

  return routes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
