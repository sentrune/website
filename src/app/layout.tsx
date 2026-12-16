import type { Metadata } from "next";
import Link from "next/link";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { siteConfig } from "@/config/site";
import { footerNavigation } from "@/config/navigation";
import { Brand, Header } from "@/atlas/Chrome";
import "./globals.css";
import "@/atlas/secondary.css";
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: "%s — Sentrune" },
  description: siteConfig.description,
};
const setTheme =
  "try{const t=localStorage.getItem('sentrune-v3');document.documentElement.classList.toggle('dark',t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches)}catch{}";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={GeistSans.variable + " " + GeistMono.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: setTheme }} />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header appUrl={siteConfig.links.app} />
        <main id="main">{children}</main>
        <footer className="wrap base">
          <Brand />
          <nav aria-label="Footer">
            {footerNavigation.flatMap((group) => group.items).map(({label, href}) => (
              <Link
                key={href}
                href={href}
              >
                {label}
              </Link>
            ))}
          </nav>
          <small>© {new Date().getFullYear()} Sentrune</small>
        </footer>
      </body>
    </html>
  );
}
