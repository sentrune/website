import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const routes = [
  {
    path: '/',
    priority: 1,
    changeFrequency: 'weekly' as const,
    lastModified: '2026-12-23T00:00:00Z',
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://sentrune.com${route.path}`,
    lastModified: new Date(route.lastModified),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
