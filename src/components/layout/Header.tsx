import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
      className="inline-flex h-8 items-center gap-1 whitespace-nowrap rounded-[6px] px-2 text-[0.8125rem] text-ink-2 transition-colors duration-[var(--dur-fast)] hover:text-ink"
    >
      {label}
      <ArrowUpRight className="size-3" aria-hidden="true" />
    </a>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-base/95 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-6">
          <Link
            href="/"
            aria-label="Sentrune home"
            className="shrink-0 rounded-[6px] text-ink"
          >
            <Logo />
          </Link>
          <Navigation />
        </div>

        <div className="hidden items-center gap-1 lg:flex">
          {siteConfig.links.docs ? (
            <LaunchLink label="Docs" href={siteConfig.links.docs} />
          ) : null}
          {siteConfig.links.app ? (
            <LaunchLink label="Sign in" href={siteConfig.links.app} />
          ) : null}
          {siteConfig.links.docs || siteConfig.links.app ? (
            <span className="mx-1 h-4 w-px bg-line-strong" aria-hidden="true" />
          ) : null}
          <Button href={siteConfig.links.earlyAccess} size="sm">
            Request early access
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Button
            href={siteConfig.links.earlyAccess}
            size="sm"
            className="hidden sm:inline-flex"
          >
            Early access
          </Button>
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
