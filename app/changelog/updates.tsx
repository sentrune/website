import { ArrowRight } from 'lucide-react';
import { FeatureTitle } from '../feature';
import type { routes } from '../metadata';
import './updates.css';

type Route = (typeof routes)[number];

type ProductUpdate = {
  id: string;
  title: string;
  summary: string;
  date?: string;
  topic?: string;
  details?: { label: string; href: Route | `${Route}#${string}` };
};

export default function Changelog({
  introduction,
  updates,
}: {
  introduction: string;
  updates: readonly [ProductUpdate, ...ProductUpdate[]];
}) {
  return (
    <section className="section updates">
      <FeatureTitle label="Sentrune">
        Changelog
      </FeatureTitle>
      <p className="feature-lead">{introduction}</p>
      <ol>
        {updates.map(({ id, date, topic, title, summary, details }) => (
          <li key={id} id={id}>
            {date ? (
              <time dateTime={date}>
                {new Date(date).toLocaleDateString('en-GB', {
                  dateStyle: 'long',
                  timeZone: 'UTC',
                })}
              </time>
            ) : (
              topic && <span className="update-topic">{topic}</span>
            )}
            <article>
              <h2>
                <a href={'#' + id}>{title}</a>
              </h2>
              <p>{summary}</p>
              {details && (
                <a className="feature-link" href={details.href}>
                  {details.label} <ArrowRight />
                </a>
              )}
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
