"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActivePath, primaryNavigation } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {primaryNavigation.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative inline-flex h-8 items-center whitespace-nowrap rounded-[6px] px-2.5 text-[0.875rem] font-medium transition-colors duration-[var(--dur-fast)]",
                  active
                    ? "bg-panel-2 text-ink shadow-[inset_0_1px_0_var(--line-subtle)]"
                    : "text-ink-2 hover:bg-panel-2/70 hover:text-ink",
                )}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2.5 bottom-0 h-[1.5px] bg-accent"
                  />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
