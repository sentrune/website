import type { Metadata } from "next";
import { HeroV2 } from "@/components/sections/HeroV2";
import { IncidentShowcase } from "@/components/sections/IncidentShowcase";
import { EditorialPrinciples } from "@/components/sections/EditorialPrinciples";
import { GovernedLoop } from "@/components/sections/GovernedLoop";
import { ArchitectureSection } from "@/components/sections/ArchitectureSection";
import { OperatingPrinciples } from "@/components/sections/OperatingPrinciples";
import { HomeFinalCTA } from "@/components/sections/HomeFinalCTA";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: "Sentrune",
      url: siteConfig.url,
      description:
        "Sentrune builds an AI infrastructure engineer for Linux servers, with human-governed remediation.",
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: "Sentrune",
      publisher: { "@id": `${siteConfig.url}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      name: "Sentrune",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Linux",
      description: siteConfig.description,
      url: siteConfig.url,
      publisher: { "@id": `${siteConfig.url}/#organization` },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <HeroV2 />
      <EditorialPrinciples />
      <IncidentShowcase />
      <GovernedLoop />
      <ArchitectureSection />
      <OperatingPrinciples />
      <HomeFinalCTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
