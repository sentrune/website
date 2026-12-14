"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { isActivePath, primaryNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        panelRef.current?.contains(target) ||
        toggleRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-11 items-center justify-center rounded-[7px] border border-line bg-panel/60 text-ink-2 transition-colors duration-[var(--dur-fast)] hover:border-line-strong hover:text-ink"
      >
        {open ? (
          <X className="size-4" aria-hidden="true" />
        ) : (
          <Menu className="size-4" aria-hidden="true" />
        )}
      </button>

      {open ? (
        <div
          ref={panelRef}
          id={panelId}
          className="animate-fade absolute inset-x-0 top-full border-b border-line bg-base shadow-[var(--shadow-float)] max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain"
        >
          <div className="container-x py-5">
            <nav aria-label="Mobile">
              <ul className="flex flex-col">
                {primaryNavigation.map((item) => {
                  const active = isActivePath(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between border-b border-line py-3.5 text-[1.0625rem] font-medium tracking-[-0.01em]",
                          active ? "text-accent" : "text-ink",
                        )}
                      >
                        {item.label}
                        <span className="mono-label">
                          {active ? "current" : ""}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {siteConfig.links.docs || siteConfig.links.app ? (
              <div
                className={cn(
                  "mt-5 grid gap-2",
                  siteConfig.links.docs && siteConfig.links.app
                    ? "grid-cols-2"
                    : "grid-cols-1",
                )}
              >
                {siteConfig.links.docs ? (
                  <Button
                    href={siteConfig.links.docs}
                    external
                    variant="secondary"
                    size="md"
                  >
                    Docs
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Button>
                ) : null}
                {siteConfig.links.app ? (
                  <Button
                    href={siteConfig.links.app}
                    external
                    variant="secondary"
                    size="md"
                  >
                    Sign in
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Button>
                ) : null}
              </div>
            ) : null}

            <Button
              href="/early-access/"
              onClick={() => setOpen(false)}
              size="lg"
              className="mt-5 w-full"
            >
              Request pilot access
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
