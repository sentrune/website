function publicEnv(name: string): string | null {
  const value = process.env[name]?.trim();
  return value ? value.replace(/\/+$/, "") : null;
}

const contactEmail = publicEnv("NEXT_PUBLIC_CONTACT_EMAIL");

export const siteConfig = {
  name: "Sentrune",
  title: "Sentrune — AI infrastructure engineer for Linux servers",
  description:
    "Sentrune detects Linux service failures, investigates probable root causes with evidence, and helps teams authorize and execute governed remediation with independent recovery verification.",
  // No official domain is established yet (see Sentrune brand governance).
  // Set NEXT_PUBLIC_SITE_URL before any public deployment.
  url: publicEnv("NEXT_PUBLIC_SITE_URL") ?? "https://sentrune.example",
  locale: "en_US",
  contactEmail,
  links: {
    docs: publicEnv("NEXT_PUBLIC_DOCS_URL"),
    app: publicEnv("NEXT_PUBLIC_APP_URL"),
    earlyAccess: "/early-access/",
  },
  ogImage: {
    path: "/og.png",
    width: 1200,
    height: 630,
    alt: "Sentrune — AI infrastructure engineer for Linux servers",
  },
} as const;

export function absoluteUrl(path: string): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
