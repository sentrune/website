import { cn } from "@/lib/utils";

type LogoMarkProps = {
  className?: string;
  decorative?: boolean;
};

/* The Sentrune rune, adapted from the product mark to a single accent
   colour so the marketing site keeps one controlled accent. */
export function LogoMark({ className, decorative = true }: LogoMarkProps) {
  return (
    <svg
      viewBox="136 129 235 254"
      fill="none"
      className={cn("size-7 shrink-0", className)}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? "true" : undefined}
      aria-label={decorative ? undefined : "Sentrune"}
    >
      <path
        d="M347 153H223L160 214l43 42h106l43 42-63 61H165"
        stroke="var(--accent)"
        strokeWidth="52"
        strokeLinejoin="bevel"
        strokeLinecap="square"
      />
    </svg>
  );
}

type LogoProps = {
  className?: string;
  markClassName?: string;
};

export function Logo({ className, markClassName }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-ink", className)}>
      <LogoMark className={cn("h-[1.375rem] w-[1.25rem]", markClassName)} />
      <span className="text-[1.0625rem] font-[580] tracking-[-0.035em]">
        Sentrune
      </span>
    </span>
  );
}
