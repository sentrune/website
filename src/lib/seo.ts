import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
};

export function pageMetadata({
  title,
  description,
  path,
  ogTitle,
}: PageMetaInput): Metadata {
  const socialTitle = ogTitle ?? `${title} — ${siteConfig.name}`;
  const image = {
    url: siteConfig.ogImage.path,
    width: siteConfig.ogImage.width,
    height: siteConfig.ogImage.height,
    alt: siteConfig.ogImage.alt,
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      title: socialTitle,
      description,
      url: absoluteUrl(path),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [siteConfig.ogImage.path],
    },
  };
}
