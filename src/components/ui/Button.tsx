import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.24),0_1px_2px_rgb(0_0_0/0.24)] hover:bg-accent-strong",
  secondary:
    "border border-line-strong bg-panel text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.05)] hover:border-ink-3 hover:bg-panel-2",
  ghost: "text-ink-2 hover:bg-panel-2 hover:text-ink",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-9 gap-1.5 rounded-[var(--control-radius)] px-3.5 text-[0.875rem]",
  md: "h-11 gap-2 rounded-[var(--control-radius)] px-4 text-[0.9375rem]",
  lg: "h-12 gap-2.5 rounded-[var(--control-radius)] px-6 text-[0.9375rem]",
};

const baseClasses =
  "group inline-flex select-none items-center justify-center text-center font-semibold transition-[color,background-color,border-color,box-shadow,transform] duration-[var(--dur-fast)] ease-[var(--ease-out)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50";

type SharedProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type LinkButtonProps = SharedProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
};

type ActionButtonProps = SharedProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
};

export type ButtonProps = LinkButtonProps | ActionButtonProps;

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(baseClasses, sizeClasses[size], variantClasses[variant], className);

  if ("href" in props && props.href !== undefined) {
    const { href, external, onClick } = props;
    const isExternal = external ?? /^https?:\/\//i.test(href);

    if (isExternal) {
      return (
        <a
          href={href}
          onClick={onClick}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    }

    if (href.startsWith("mailto:") || href.startsWith("#")) {
      return (
        <a href={href} onClick={onClick} className={classes}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }

  const { type = "button", disabled, onClick } = props;
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
