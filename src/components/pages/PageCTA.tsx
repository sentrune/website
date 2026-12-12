import { Button } from "@/components/ui/Button";

type PageCTAProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
};

export function PageCTA({
  eyebrow,
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: PageCTAProps) {
  return (
    <section className="pg-cta" aria-labelledby="page-cta-title">
      <div className="pg-wrap">
        <span className="pg-eyebrow">{eyebrow}</span>
        <h2 id="page-cta-title">{title}</h2>
        <p>{description}</p>
        <div className="pg-actions">
          <Button href={primaryHref} size="lg">
            {primaryLabel}
          </Button>
          <Button href={secondaryHref} size="lg" variant="secondary">
            {secondaryLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
