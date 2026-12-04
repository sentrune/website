import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { footerNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";

function ExternalItem({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-[0.875rem] text-ink-2 transition-colors duration-[var(--dur-fast)] hover:text-ink"
    >
      {label}
      <ArrowUpRight className="size-3" aria-hidden="true" />
    </a>
  );
}

function SoonItem({ label, note }: { label: string; note: string }) {
  return (
    <span
      title={note}
      className="flex items-baseline gap-2 text-[0.875rem] text-ink-3"
    >
      {label}
      <span className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-ink-3">
        Soon
      </span>
    </span>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-base-raised">
      <div className="container-x py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.9fr)_minmax(0,0.9fr)_minmax(0,0.9fr)] lg:gap-10">
          <div className="max-w-sm">
            <Link href="/" aria-label="Sentrune home" className="inline-flex">
              <Logo />
            </Link>
            <p className="copy mt-4">
              An AI infrastructure engineer for Linux servers. Detect, investigate,
              approve and verify — with evidence at every step.
            </p>
            <p className="technical mt-6 border-l border-line-accent pl-3 text-[0.6875rem] text-ink-3">
              {siteConfig.maturity.short}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-3 lg:grid-cols-3">
            {footerNavigation.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="mono-label">{group.title}</h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-[0.875rem] text-ink-2 transition-colors duration-[var(--dur-fast)] hover:text-ink"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <nav aria-label="Resources" className="col-span-2 sm:col-span-1">
              <h2 className="mono-label">Resources</h2>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:flex sm:flex-col">
                <li>
                  {siteConfig.links.docs ? (
                    <ExternalItem label="Documentation" href={siteConfig.links.docs} />
                  ) : (
                    <SoonItem
                      label="Documentation"
                      note="Documentation opens with launch"
                    />
                  )}
                </li>
                <li>
                  {siteConfig.links.app ? (
                    <ExternalItem label="Sign in" href={siteConfig.links.app} />
                  ) : (
                    <SoonItem label="Sign in" note="Sign-in opens with launch" />
                  )}
                </li>
                <li>
                  <Link
                    href="/security/"
                    className="text-[0.875rem] text-ink-2 transition-colors duration-[var(--dur-fast)] hover:text-ink"
                  >
                    Security model
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-[0.75rem] text-ink-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© {year} Sentrune. All rights reserved.</span>
            <span className="text-ink-3">Customer-owned Linux infrastructure.</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono text-[0.5625rem] uppercase tracking-[0.1em]">
              Pre-launch · no public signup
            </span>
            {siteConfig.contactEmail ? (
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="transition-colors hover:text-ink"
              >
                {siteConfig.contactEmail}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
