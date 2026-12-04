import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  id?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === "center" && "mx-auto flex max-w-3xl flex-col items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="eyebrow flex items-center gap-2.5">
          <span
            className={cn("h-px w-5 bg-accent/70", align === "center" && "hidden")}
            aria-hidden="true"
          />
          {eyebrow}
        </p>
      ) : null}
      <h2 id={id} className={cn("type-section", eyebrow && "mt-4")}>
        {title}
      </h2>
      {description ? (
        <p className={cn("lead mt-4 max-w-2xl", align === "center" && "mx-auto")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
