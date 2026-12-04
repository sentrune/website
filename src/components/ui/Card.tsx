import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
};

export function Card({ children, className, interactive = false }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-md)] border border-line bg-panel shadow-[var(--shadow-panel)]",
        interactive &&
          "transition-[border-color,background-color] duration-[var(--dur-base)] ease-[var(--ease-out)] hover:border-line-strong hover:bg-panel-2",
        className,
      )}
    >
      {children}
    </div>
  );
}
