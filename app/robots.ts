import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const origin = 'https://sentrune.com';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}
