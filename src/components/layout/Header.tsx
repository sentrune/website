import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { Navigation } from "@/components/layout/Navigation";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

function LaunchLink({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-8 items-center gap-1 whitespace-nowrap rounded-[2px] px-2 text-[0.8125rem] text-ink-2 transition-colors duration-[var(--dur-fast)] hover:text-ink"
    >
      {label}
      <ArrowUpRight className="size-3" aria-hidden="true" />
    </a>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-base/92 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-8">
          <Link
            href="/"
            aria-label="Sentrune home"
            className="shrink-0 rounded-[6px] text-ink"
          >
            <Logo />
          </Link>
          <Navigation />
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {(siteConfig.links.docs || siteConfig.links.app) ? (
            <div className="flex items-center gap-1">
              {siteConfig.links.docs ? (
                <LaunchLink label="Docs" href={siteConfig.links.docs} />
              ) : null}
              {siteConfig.links.app ? (
                <LaunchLink label="Sign in" href={siteConfig.links.app} />
              ) : null}
            </div>
          ) : null}
          <Button href="/early-access/" size="sm">
            Request pilot access
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Button>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <Link
            href="/early-access/"
            className="inline-flex h-9 items-center whitespace-nowrap rounded-[2px] px-2 text-[0.8125rem] font-medium text-ink-2 transition-colors duration-[var(--dur-fast)] hover:text-ink"
          >
            Pilot access
          </Link>
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
