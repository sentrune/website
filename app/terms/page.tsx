import { FeatureTitle } from '../feature';
import { pageMetadata } from '../metadata';
import { notice } from '../../pilot';
import '../legal.css';

export const metadata = {
  ...pageMetadata(
    '/terms/',
    'Website Terms of Use (Draft) | Sentrune',
    'Terms for visiting the Sentrune website, exploring interactive demonstrations and enquiring about a guided pilot.',
  ),
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <article className="legal">
      <FeatureTitle label="Draft">Website Terms of Use</FeatureTitle>
      <p className="feature-lead">
        The Website Terms of Use for sentrune.com are pending publication.
        For questions about the website, email{' '}
        <a href="mailto:hello@sentrune.com">hello@sentrune.com</a>.
      </p>
      <p>
        See also our <a href={notice}>Privacy Notice</a>.
      </p>
    </article>
  );
}
