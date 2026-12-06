import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "neutral" | "accent" | "ok" | "warn" | "crit" | "info" | "outline";

const toneClasses: Record<BadgeTone, string> = {
  neutral: "border-line bg-panel-2 text-ink-2",
  accent: "border-accent/30 bg-accent-soft text-accent",
  ok: "border-ok/30 bg-ok-soft text-ok",
  warn: "border-warn/30 bg-warn-soft text-warn",
  crit: "border-crit/30 bg-crit-soft text-crit",
  info: "border-info/30 bg-info-soft text-info",
  outline: "border-line-strong bg-transparent text-ink-2",
};

type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
  dot?: boolean;
  size?: "sm" | "md";
  className?: string;
};

const sizeClasses = {
  sm: "px-2 py-1 text-[0.6875rem]",
  md: "px-2.5 py-1 text-[0.75rem]",
} as const;

export function Badge({
  children,
  tone = "neutral",
  dot = false,
  size = "sm",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[6px] border font-mono font-medium uppercase leading-none tracking-[0.06em]",
        sizeClasses[size],
        toneClasses[tone],
        className,
      )}
    >
      {dot ? (
        <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      ) : null}
      {children}
    </span>
  );
}
