const PLACEHOLDER_ORIGIN = "https://sentrune.example";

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

function resolveContactEmail(): string | null {
  const raw = publicEnv("NEXT_PUBLIC_CONTACT_EMAIL");
  if (!raw) return null;
  const cleaned = raw.replace(/^mailto:/i, "").split("?")[0]?.trim() ?? "";
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned) ? cleaned : null;
}

const siteOrigin = resolveSiteOrigin();
const contactEmail = resolveContactEmail();
const contactUrl = normalizeHttpUrl(publicEnv("NEXT_PUBLIC_CONTACT_URL"));
const contactMailto = contactEmail
  ? `mailto:${contactEmail}?subject=${encodeURIComponent("Sentrune pilot evaluation")}`
  : null;

export const siteConfig = {
  name: "Sentrune",
  title: "Sentrune — Autonomous AI Infrastructure Engineer",
  positioning: "AI SRE for applications and services running on Linux",
  description:
    "Sentrune is an autonomous AI infrastructure engineer for applications and services running on Linux. Monitor failures, investigate incidents with AI and verify recovery.",
  // No official domain is established yet (see Sentrune brand governance).
  // Set NEXT_PUBLIC_SITE_URL before any public deployment.
  url: siteOrigin,
  isPlaceholderUrl: siteOrigin === PLACEHOLDER_ORIGIN,
  locale: "en_US",
  contactEmail,
  contactMailto,
  links: {
    docs: normalizeHttpUrl(publicEnv("NEXT_PUBLIC_DOCS_URL")),
    app: normalizeHttpUrl(publicEnv("NEXT_PUBLIC_APP_URL")),
    contact: contactUrl,
    github: "https://github.com/sentrune/website",
    githubInquiry:
      "https://github.com/sentrune/website/issues/new?title=Pilot+evaluation+inquiry",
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
