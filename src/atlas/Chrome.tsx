"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNavigation, isActivePath } from "@/config/navigation";

import { useRef, useState } from "react";
import { Menu, X, Sun, Moon, ArrowRight } from "lucide-react";

export function Brand() {
  return (
    <Link className="brand" href="/">
      <svg viewBox="136 129 235 254" width="27" height="30" aria-hidden="true">
        <path
          d="M347 153H223L160 214l43 42h106l43 42-63 61H165"
          stroke="currentColor"
          fill="none"
          strokeWidth="52"
          strokeLinejoin="bevel"
          strokeLinecap="square"
        />
      </svg>
      Sentrune
    </Link>
  );
}
function toggle() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("sentrune-v3", dark ? "dark" : "light");
  } catch {
    /* Session only */
  }
}
export function Header({ appUrl }: { appUrl: string | null }) {
  const pathname = usePathname();
  const [open, set] = useState(false),
    nav = useRef<HTMLElement>(null),
    button = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="mast ink-field"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          set(false);
          button.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
    >
      <div className="wrap">
        <Brand />
        <nav
          aria-label="Primary"
          className={open ? "show" : ""}
          id="links"
          ref={nav}
        >
          {primaryNavigation.map(({label, href}) => (
            <Link key={label} href={href} aria-current={isActivePath(pathname, href) ? "page" : undefined} onClick={() => set(false)}>
              {label}
            </Link>
          ))}
          {appUrl && (
            <a href={appUrl} aria-label="Sign in to Sentrune Console" onClick={() => set(false)}>
              Sign in
            </a>
          )}
        </nav>
        <div className="tools">
          <button
            id="theme"
            aria-label="Toggle light and dark theme"
            onClick={toggle}
          >
            <Moon size={19} aria-hidden="true" />
            <Sun size={19} aria-hidden="true" />
          </button>
          <Link
            href="/early-access/"
            className="pill"
            onClick={() => set(false)}
          >
            <span>
              Request a <span className="long">guided </span>pilot
            </span>{" "}
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
          <button
            ref={button}
            id="menu"
            aria-expanded={open}
            aria-controls="links"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => {
              set(!open);
              if (!open)
                requestAnimationFrame(() =>
                  nav.current?.querySelector("a")?.focus(),
                );
            }}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
