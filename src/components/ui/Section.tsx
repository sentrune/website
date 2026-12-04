import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  children: ReactNode;
  id?: string;
  tone?: "dark" | "light";
  size?: "default" | "tight";
  className?: string;
};

export function Section({
  children,
  id,
  tone = "dark",
  size = "default",
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      data-tone={tone === "light" ? "light" : undefined}
      className={cn(
        "relative bg-base text-ink",
        size === "tight" ? "section-tight" : "section",
        className,
      )}
    >
      {children}
    </section>
  );
}
