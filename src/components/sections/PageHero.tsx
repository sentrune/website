import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  meta?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  aside,
  meta,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(60%_50%_at_20%_0%,var(--accent-soft),transparent_70%)]"
      />
      <div className="container-x relative pb-14 pt-16 sm:pt-20 lg:pb-18 lg:pt-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-end lg:gap-16">
          <div className="animate-rise">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="type-page mt-5 max-w-4xl">{title}</h1>
            <p className="lead mt-6 max-w-2xl">{description}</p>
            {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
          </div>
          {aside ? (
            <div className="animate-rise delay-2 lg:pb-1">{aside}</div>
          ) : null}
        </div>
        {meta ? <div className="mt-12 border-t border-line pt-5">{meta}</div> : null}
      </div>
    </section>
  );
}
