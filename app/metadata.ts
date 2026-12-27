import type { Metadata } from 'next';
import { notice } from '../pilot';
import { origin, publicRoutes as routes, markdownPath } from '../public-routes';

export { origin, routes };

const image = {
  url: '/sentrune-social.png',
  width: 1200,
  height: 630,
  alt: 'Sentrune — Your autonomous AI infrastructure engineer.',
};

export function pageMetadata(
  path: (typeof routes)[number] | typeof notice | '/terms/' | `/docs/${string}`,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: origin + path,
      types: path === notice || path === '/terms/' ? undefined
        : { 'text/markdown': origin + markdownPath(path) },
    },
    openGraph: {
      type: 'website',
      siteName: 'Sentrune',
      url: origin + path,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}
