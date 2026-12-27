import { pageMetadata } from '../metadata';
import Changelog from './updates';

export const metadata = pageMetadata(
  '/changelog/',
  'Changelog | Sentrune',
  'Follow Sentrune product updates and guided pilot milestones in AI engineering, proactive investigation and recovery verification.',
);

export default function ChangelogPage() {
  return (
    <Changelog
      introduction="Follow Sentrune product updates and development milestones. These capabilities are in focus for invitation-only guided pilots on customer-owned Linux infrastructure."
      updates={[
        {
          id: 'maintenance',
          topic: 'AI Engineer',
          title: 'Context-aware AI engineering',
          summary:
            'Ask AI Engineer when to restart a service. It can use available evidence about active connections, database migrations and queued work to explain when to drain traffic, wait for a job to finish or check a dependency first.',
          details: { label: 'Compare three hosts', href: '/ai-engineer/#maintenance' },
        },
        {
          id: 'investigation',
          topic: 'Monitoring',
          title: 'Proactive monitoring and investigation',
          summary:
            'Sentrune continuously monitors configured applications and services. When automatic investigation is enabled, eligible alerts can trigger a review of logs and health checks to identify a likely cause and suggest a next step.',
          details: {
            label: 'Follow an investigation',
            href: '/proactive-operations/',
          },
        },
        {
          id: 'recovery',
          topic: 'Operations',
          title: 'Governed remediation and recovery verification',
          summary:
            'Where execution is enabled, a service restart requires human approval for the selected target. Independent health checks then test whether the service has recovered and flag inconclusive results for follow-up.',
          details: { label: 'Review approval and recovery checks', href: '/security/#approvals' },
        },
      ]}
    />
  );
}
