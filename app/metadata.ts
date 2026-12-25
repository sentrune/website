import type { Metadata } from 'next';
import { notice } from '../pilot';
export const origin = 'https://sentrune.com';
export const routes = [
  '/',
  '/product/',
  '/ai-engineer/',
  '/infrastructure/',
  '/applications/',
  '/proactive-operations/',
  '/integrations/',
  '/source-releases/',
  '/extensibility/',
  '/security/',
  '/solutions/',
  '/about/',
  '/changelog/',
] as const;
const image = {
  url: '/sentrune-social.png',
  width: 1200,
  height: 630,
  alt: 'Sentrune — Your autonomous AI infrastructure engineer.',
};

export function pageMetadata(
  path: (typeof routes)[number] | typeof notice | '/terms/',
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: origin + path },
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
