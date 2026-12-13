import type { ReactNode } from "react";
import {
  Activity,
  Boxes,
  ChevronRight,
  LayoutDashboard,
  Network,
  ScrollText,
  Search,
  Server,
  ShieldCheck,
  Siren,
  Sparkles,
} from "lucide-react";
import { LogoMark } from "@/components/layout/Logo";
import { surfaceNav, surfaceOrg } from "@/content/product-surfaces";
import { cn } from "@/lib/utils";

const icons = {
  overview: LayoutDashboard,
  infrastructure: Server,
  topology: Network,
  services: Boxes,
  incidents: Siren,
  approvals: ShieldCheck,
  investigations: Sparkles,
  audit: ScrollText,
} as const;

type SurfaceShellProps = {
  active: keyof typeof icons;
  crumbs: readonly string[];
  children: ReactNode;
  caption: string;
  className?: string;
  stateLabel?: string;
};

/* A static, labelled application frame. It mirrors the authenticated console's
   chrome but exposes no fake controls: navigation and search are rendered as
   display text, not links or inputs. */
export function SurfaceShell({
  active,
  crumbs,
  children,
  caption,
  className,
  stateLabel = "state 14:32:12 UTC",
}: SurfaceShellProps) {
  return (
    <figure className={cn("sf", className)}>
      <div className="sf-demo">
        <span>Illustrative interface · synthetic data</span>
        <span>Read-only sample · {stateLabel}</span>
      </div>

      <div className="sf-app">
        <header className="sf-topbar">
          <span className="sf-brand">
            <LogoMark decorative />
            <b>Sentrune</b>
          </span>
          <span className="sf-mobile-ctx" aria-hidden="true">
            {surfaceOrg.workspace}
          </span>
          <nav className="sf-crumbs" aria-label="Sample application breadcrumb">
            {crumbs.map((crumb, index) => (
              <span key={`${crumb}-${index}`}>
                {index > 0 && (
                  <ChevronRight className="sf-crumb-sep" aria-hidden="true" />
                )}
                <span className={index === crumbs.length - 1 ? "on" : undefined}>
                  {crumb}
                </span>
              </span>
            ))}
          </nav>
          <span className="sf-search" aria-hidden="true">
            <Search className="size-3.5" />
            Search workspace
            <kbd>⌘P</kbd>
          </span>
          <span className="sf-topcounts" aria-hidden="true">
            <span className="crit">1 incident</span>
            <span className="warn">1 approval</span>
          </span>
          <span className="sf-avatar" aria-hidden="true">
            {surfaceOrg.initials}
          </span>
        </header>

        <div className="sf-body">
          <aside className="sf-sidebar" aria-label="Sample application navigation">
            <div className="sf-workspace">
              <span className="sf-ws-mark" aria-hidden="true">
                PE
              </span>
              <span>
                <b>{surfaceOrg.workspace}</b>
                <em>{surfaceOrg.plan}</em>
              </span>
            </div>

            {surfaceNav.map((group) => (
              <div className="sf-navgroup" key={group.label}>
                <span className="sf-navlabel">{group.label}</span>
                <ul>
                  {group.items.map((item) => {
                    const Icon = icons[item.id as keyof typeof icons];
                    return (
                      <li
                        key={item.id}
                        className={item.id === active ? "on" : undefined}
                      >
                        <Icon aria-hidden="true" />
                        <span>{item.label}</span>
                        {"count" in item && item.count ? (
                          <b
                            className={
                              "warn" in item && item.warn ? "warn" : undefined
                            }
                          >
                            {item.count}
                          </b>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            <div className="sf-navgroup sf-recent">
              <span className="sf-navlabel">Recent</span>
              <ul>
                <li>
                  <Activity aria-hidden="true" />
                  <span>Diagnose #2481</span>
                </li>
                <li>
                  <ShieldCheck aria-hidden="true" />
                  <span>Review rmd-117</span>
                </li>
              </ul>
            </div>

            <div className="sf-user">
              <span className="sf-avatar" aria-hidden="true">
                {surfaceOrg.initials}
              </span>
              <span>
                <b>{surfaceOrg.operator}</b>
                <em>{surfaceOrg.plan}</em>
              </span>
            </div>
          </aside>

          <div className="sf-main">{children}</div>
        </div>
      </div>

      <figcaption className="sf-caption">{caption}</figcaption>
    </figure>
  );
}
