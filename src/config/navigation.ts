export type NavItem = {
  label: string;
  href: string;
};

export const primaryNavigation: readonly NavItem[] = [
  { label: "Product", href: "/product/" },
  { label: "How It Works", href: "/how-it-works/" },
  { label: "Features", href: "/features/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Security", href: "/security/" },
];

export const footerNavigation: ReadonlyArray<{
  title: string;
  items: readonly NavItem[];
}> = [
  {
    title: "Product",
    items: [
      { label: "Overview", href: "/product/" },
      { label: "How it works", href: "/how-it-works/" },
      { label: "Features", href: "/features/" },
      { label: "Security", href: "/security/" },
    ],
  },
  {
    title: "Get started",
    items: [
      { label: "Request early access", href: "/early-access/" },
      { label: "Pricing model", href: "/pricing/" },
      { label: "Rollout status", href: "/product/#status" },
    ],
  },
];

export function isActivePath(pathname: string, href: string): boolean {
  const base = href.replace(/\/+$/, "") || "/";
  if (base === "/") return pathname === "/";
  return pathname === base || pathname.startsWith(`${base}/`);
}
