import { source } from './docs/source';
import type { MetadataRoute } from 'next';
import { origin, routes } from './metadata';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [...routes, ...source.getPages().map((page) => page.url + '/')].map((path) => ({ url: origin + path }));
}
