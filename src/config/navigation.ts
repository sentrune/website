export type NavItem = {
  label: string;
  href: string;
};

export const primaryNavigation: readonly NavItem[] = [
  { label: "Product", href: "/product/" },
  { label: "How It Works", href: "/how-it-works/" },
  { label: "Features", href: "/features/" },
  { label: "Security", href: "/security/" },
  { label: "Documentation", href: "/docs/" },
];

export const footerNavigation: ReadonlyArray<{
  title: string;
  items: readonly NavItem[];
}> = [
  {
    title: "Product",
    items: [
      { label: "Product", href: "/product/" },
      { label: "How It Works", href: "/how-it-works/" },
      { label: "Features", href: "/features/" },
    ],
  },
  {
    title: "Platform",
    items: [
      { label: "Pricing", href: "/pricing/" },
      { label: "Security", href: "/security/" },
      { label: "Documentation", href: "/docs/" },
      { label: "Changelog", href: "/changelog/" },
      { label: "Early Access", href: "/early-access/" },
    ],
  },
];

export function isActivePath(pathname: string, href: string): boolean {
  const base = href.replace(/\/+$/, "") || "/";
  if (base === "/") return pathname === "/";
  return pathname === base || pathname.startsWith(`${base}/`);
}
