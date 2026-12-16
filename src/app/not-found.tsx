import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Layers2, Route } from "lucide-react";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This address does not lead to a Sentrune page. Return home, explore the product or find a guide in the documentation.",
  robots: { index: false, follow: true },
};

const destinations = [
  { href: "/product/", title: "Explore the product", description: "Meet your AI infrastructure engineer.", icon: Layers2 },
  { href: "/how-it-works/", title: "See how it works", description: "From the first signal to verified recovery.", icon: Route },
  { href: "/docs/", title: "Find a guide", description: "Onboarding, workflows and operational boundaries.", icon: BookOpen },
];

export default function NotFound() {
  return (
    <div className={styles.page}>
      <section className={`wrap ${styles.hero}`} aria-labelledby="missing-title">
        <div className={styles.copy}>
          <h1 id="missing-title">A missing page.<br />A clear way forward.</h1>
          <p>We couldn’t find a page at this address. The link may have changed, or there may be a typo in the URL.</p>
          <Link className="pill green" href="/">Back to the homepage <ArrowRight size={19} aria-hidden="true" /></Link>
        </div>
        <div className={styles.figure} aria-hidden="true">
          <div className={styles.figureTop}><code>sentrune / website</code><span>Page not found</span></div>
          <span className={styles.errorCode}>404<span className={styles.cursor} /></span>
          <svg className={styles.route} viewBox="0 0 480 100" fill="none">
            <path className={styles.unmatched} d="M42 0V26Q42 42 58 42H390" />
            <circle cx="404" cy="42" r="7" className={styles.missingNode} />
            <path className={styles.returnPath} d="M42 42V68Q42 84 58 84H432" />
            <path className={styles.arrow} d="m424 77 8 7-8 7" />
            <circle cx="42" cy="8" r="4" className={styles.origin} />
          </svg>
          <div className={styles.figureBottom}><code>/</code><span>There’s a way back.</span><ArrowUpRight size={17} /></div>
        </div>
      </section>
      <nav className={`wrap ${styles.destinations}`} aria-label="Continue exploring Sentrune">
        <h2>Or pick up from here.</h2>
        <div className={styles.links}>
          {destinations.map(({ href, title, description, icon: Icon }) => (
            <Link href={href} key={href} className={styles.destination}>
              <Icon size={21} aria-hidden="true" />
              <span><strong>{title}</strong><span>{description}</span></span>
              <ArrowUpRight size={20} className={styles.linkArrow} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
