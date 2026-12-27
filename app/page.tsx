import HomePage from './homepage';
import { publisher, software, StructuredData, website } from './structured-data';
import { pageMetadata } from './metadata';

export const metadata = pageMetadata(
  '/',
  'Sentrune — AI SRE & Autonomous AI Infrastructure Engineer',
  'Sentrune is an AI SRE for Linux. Continuously monitor configured applications and services, investigate likely causes and verify recovery after approved changes.',
);

export default function Page() {
  return (
    <>
      <StructuredData data={{
        ...website, description: metadata.description, publisher, about: software,
      }} />
      <HomePage />
    </>
  );
}
