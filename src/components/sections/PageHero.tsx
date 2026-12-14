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
    <section className="astra-hero-stage border-b border-line bg-base">
      <div className="container-x relative pb-14 pt-14 sm:pt-18 lg:pb-16 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-end lg:gap-16">
          <div className="animate-rise">
            <p className="astra-label">{eyebrow}</p>
            <h1 className="type-page mt-4 max-w-4xl">{title}</h1>
            <p className="lead mt-5 max-w-2xl">{description}</p>
            {actions ? <div className="mt-7 flex flex-wrap gap-3">{actions}</div> : null}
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
