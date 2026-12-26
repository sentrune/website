import { origin } from '@/public-routes';

export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c'),
      }}
    />
  );
}

export const publisher = {
  '@type': 'Organization',
  '@id': origin + '/#organization',
  name: 'Sentrune',
  url: origin + '/',
  email: 'hello@sentrune.com',
};
