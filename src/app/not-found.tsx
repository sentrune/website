import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LogoMark } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The requested Sentrune page does not exist.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-60"
      />
      <div className="container-x relative flex min-h-[70vh] flex-col justify-center py-24">
        <div className="flex items-center gap-3">
          <LogoMark className="size-5" />
          <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-ink-3">
            404 · Route not found
          </span>
        </div>
        <h1 className="type-page mt-6 max-w-2xl">
          This route has no incident record.
        </h1>
        <p className="lead mt-5 max-w-xl">
          The page you requested does not exist. No evidence was collected, no
          hypothesis was formed and no action was taken.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Button>
          <Button href="/how-it-works/" variant="secondary">
            Explore the workflow
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
        <p className="mt-10 font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-ink-3">
          Sentrune / error surface
        </p>
        <Link
          href="/early-access/"
          className="mt-2 w-fit text-[0.8125rem] text-accent transition-colors hover:text-accent-strong"
        >
          Request early access instead
        </Link>
      </div>
    </section>
  );
}
