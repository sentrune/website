import { FeatureTitle } from '../feature';
import { pageMetadata } from '../metadata';
import { notice } from '../../pilot';
import '../legal.css';

export const metadata = {
  ...pageMetadata(
    notice,
    'Privacy Notice (Draft) | Sentrune',
    'How Sentrune handles website visits, interactive demos and guided pilot enquiries, and how to contact us about your information.',
  ),
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <article className="legal" data-pilot-notice="draft">
      <FeatureTitle label="Draft">Privacy Notice</FeatureTitle>
      <p className="feature-lead">
        The Privacy Notice for sentrune.com is pending publication. Online
        submissions are currently disabled. For privacy questions, email{' '}
        <a href="mailto:hello@sentrune.com">hello@sentrune.com</a>.
      </p>
      <p>
        See also our <a href="/terms/">Website Terms of Use</a>.
      </p>
    </article>
  );
}
