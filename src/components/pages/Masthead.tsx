import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type MastheadProps = {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  rail?: ReactNode;
  className?: string;
};

export function Masthead({
  eyebrow,
  title,
  lead,
  actions,
  aside,
  rail,
  className,
}: MastheadProps) {
  return (
    <section className={cn("pg-mast", className)}>
      <div className="pg-wrap">
        <div className="pg-mast-grid">
          <div className="pg-mast-main">
            <span className="pg-eyebrow">{eyebrow}</span>
            <h1 className="pg-h1">{title}</h1>
            <p className="pg-lead">{lead}</p>
            {actions ? <div className="pg-mast-actions">{actions}</div> : null}
          </div>
          {aside ? <div className="pg-mast-aside">{aside}</div> : null}
        </div>
        {rail ? <div className="pg-mast-rail">{rail}</div> : null}
      </div>
    </section>
  );
}
