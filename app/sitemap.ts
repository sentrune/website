import type { MetadataRoute } from 'next';
import { origin, routes } from './metadata';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({ url: origin + path }));
}
