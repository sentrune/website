import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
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
      className="inline-flex items-center gap-1 text-[0.9375rem] text-ink-2 transition-colors duration-[var(--dur-fast)] hover:text-ink"
    >
      {label}
      <ArrowUpRight className="size-3.5" aria-hidden="true" />
    </a>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer border-t border-line bg-base-raised">
      <div className="container-x py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)_minmax(0,0.9fr)_minmax(0,0.9fr)] lg:gap-10">
          <div className="max-w-sm">
            <Link href="/" aria-label="Sentrune home" className="inline-flex">
              <Logo />
            </Link>
            <p className="copy mt-4">
              An autonomous AI infrastructure engineer for Linux applications,
              services and infrastructure. Detect, investigate, approve, and
              verify with evidence at every step.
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
                        className="text-[0.9375rem] text-ink-2 transition-colors duration-[var(--dur-fast)] hover:text-ink"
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
                  <Link
                    href="/changelog/"
                    className="text-[0.9375rem] text-ink-2 transition-colors duration-[var(--dur-fast)] hover:text-ink"
                  >
                    Changelog
                  </Link>
                </li>
                {siteConfig.links.docs ? (
                  <li>
                    <ExternalItem
                      label="Documentation"
                      href={siteConfig.links.docs}
                    />
                  </li>
                ) : null}
                {siteConfig.links.app ? (
                  <li>
                    <ExternalItem label="Sign in" href={siteConfig.links.app} />
                  </li>
                ) : null}
                <li>
                  <Link
                    href="/security/"
                    className="text-[0.9375rem] text-ink-2 transition-colors duration-[var(--dur-fast)] hover:text-ink"
                  >
                    Security model
                  </Link>
                </li>
                <li>
                  <ExternalItem label="GitHub" href={siteConfig.links.github} />
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-line pt-6 text-[0.8125rem] text-ink-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© {year} Sentrune. All rights reserved.</span>
            <span>Customer-owned Linux infrastructure.</span>
            {siteConfig.contactEmail && siteConfig.contactMailto ? (
              <a
                href={siteConfig.contactMailto}
                className="transition-colors hover:text-ink"
              >
                {siteConfig.contactEmail}
              </a>
            ) : null}
          </div>
          <div className="flex items-center">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
