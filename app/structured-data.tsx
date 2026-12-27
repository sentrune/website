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
  logo: origin + '/icon.svg',
  email: 'hello@sentrune.com',
};

export const website = {
  '@type': 'WebSite',
  '@id': origin + '/#website',
  name: 'Sentrune',
  url: origin + '/',
};

export const software = {
  '@type': 'SoftwareApplication',
  '@id': origin + '/product/#software',
  name: 'Sentrune',
  url: origin + '/product/',
  applicationCategory: 'DeveloperApplication',
};
