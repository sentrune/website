import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  children: ReactNode;
  id?: string;
  tone?: "default" | "dark" | "light" | "surface";
  size?: "default" | "tight";
  className?: string;
};

export function Section({
  children,
  id,
  tone = "default",
  size = "default",
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      data-tone={tone === "light" ? "light" : undefined}
      className={cn(
        "relative text-ink",
        tone === "surface" ? "bg-base-raised" : "bg-base",
        size === "tight" ? "section-tight" : "section",
        className,
      )}
    >
      {children}
    </section>
  );
}
