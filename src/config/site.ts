const PLACEHOLDER_ORIGIN = "https://sentrune.example";
const TEMPORARY_PILOT_EMAIL = "pilot@sentrune.example";

function publicEnv(name: string): string | null {
  const value = process.env[name]?.trim();
  return value ? value.replace(/\/+$/, "") : null;
}

function normalizeHttpUrl(raw: string | null): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    return parsed.toString().replace(/\/+$/, "");
  } catch {
    return null;
  }
}

function resolveSiteOrigin(): string {
  const candidate =
    publicEnv("NEXT_PUBLIC_SITE_URL") ?? publicEnv("CF_PAGES_URL");
  if (!candidate) return PLACEHOLDER_ORIGIN;
  const withScheme = /^https?:\/\//i.test(candidate)
    ? candidate
    : `https://${candidate}`;
  try {
    const parsed = new URL(withScheme);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.origin;
    }
  } catch {
    return PLACEHOLDER_ORIGIN;
  }
  return PLACEHOLDER_ORIGIN;
}

function resolveContactEmail(): string {
  const raw = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  if (!raw) return TEMPORARY_PILOT_EMAIL;
  const cleaned = raw.replace(/^mailto:/i, "").split("?")[0]?.trim() ?? "";
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)
    ? cleaned
    : TEMPORARY_PILOT_EMAIL;
}

const siteOrigin = resolveSiteOrigin();
const contactEmail = resolveContactEmail();
const configuredContactUrl = normalizeHttpUrl(process.env.NEXT_PUBLIC_CONTACT_URL?.trim() ?? null);
const contactUrl = configuredContactUrl?.startsWith("https://") ? configuredContactUrl : null;
const contactMailto = `mailto:${contactEmail}?subject=${encodeURIComponent("Sentrune pilot evaluation")}`;

export const siteConfig = {
  name: "Sentrune",
  title: "Sentrune — Autonomous AI Infrastructure Engineer",
  positioning: "AI infrastructure engineer for Linux applications, services and infrastructure",
  description:
    "Sentrune is an autonomous AI infrastructure engineer for Linux applications, services and infrastructure. Understand service health, ask everyday operational questions and investigate incidents, with human-approved changes and independent recovery checks.",
  // No official domain is established yet (see Sentrune brand governance).
  // Set NEXT_PUBLIC_SITE_URL before any public deployment.
  url: siteOrigin,
  isPlaceholderUrl: siteOrigin === PLACEHOLDER_ORIGIN,
  locale: "en_US",
  contactEmail,
  contactMailto,
  pilotContactHref: contactUrl ?? contactMailto,
  // This flag describes configuration, not inbox deliverability. Verify delivery before publishing.
  isPlaceholderContact: contactUrl === null && contactEmail.toLowerCase().endsWith(".example"),
  links: {
    docs: "/docs/",
    app: normalizeHttpUrl(publicEnv("NEXT_PUBLIC_APP_URL")),
    contact: contactUrl,
    github: "https://github.com/sentrune/website",
    earlyAccess: "/early-access/",
  },
  ogImage: {
    path: "/og.png",
    width: 1200,
    height: 630,
    alt: "Sentrune — autonomous AI infrastructure engineer for Linux applications, services and infrastructure",
  },
} as const;

export function absoluteUrl(path: string): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
