import type { Metadata } from 'next';
import HomePage from './homepage';

const title = 'Sentrune — AI SRE & Autonomous Infrastructure Engineer';
const description =
  'Sentrune is an AI SRE platform for Linux infrastructure. Investigate application issues, identify likely root causes and resolve problems with human-approved changes.';
const image = {
  url: '/sentrune-social.png',
  width: 1200,
  height: 630,
  alt: 'Sentrune — Your autonomous AI infrastructure engineer.',
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Sentrune',
    url: '/',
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

export default HomePage;
