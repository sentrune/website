import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";

export const dynamic = "force-static";

const routes = [
  {
    path: "/",
    priority: 1,
    changeFrequency: "weekly" as const,
    lastModified: "2026-12-07T00:00:00Z",
  },
  {
    path: "/product/",
    priority: 0.9,
    changeFrequency: "monthly" as const,
    lastModified: "2026-12-07T00:00:00Z",
  },
  {
    path: "/how-it-works/",
    priority: 0.9,
    changeFrequency: "monthly" as const,
    lastModified: "2026-12-07T00:00:00Z",
  },
  {
    path: "/features/",
    priority: 0.8,
    changeFrequency: "monthly" as const,
    lastModified: "2026-12-07T00:00:00Z",
  },
  {
    path: "/security/",
    priority: 0.8,
    changeFrequency: "monthly" as const,
    lastModified: "2026-12-07T00:00:00Z",
  },
  {
    path: "/pricing/",
    priority: 0.7,
    changeFrequency: "monthly" as const,
    lastModified: "2026-12-07T00:00:00Z",
  },
  {
    path: "/early-access/",
    priority: 0.7,
    changeFrequency: "monthly" as const,
    lastModified: "2026-12-05T00:00:00Z",
  },
  {
    path: "/changelog/",
    priority: 0.6,
    changeFrequency: "weekly" as const,
    lastModified: "2026-12-05T00:00:00Z",
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: new Date(route.lastModified),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
