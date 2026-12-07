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
  title: { absolute: "Sentrune — AI SRE for Applications Running on Linux" },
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
      slogan: "Autonomous AI Infrastructure Engineer",
      description:
        "Sentrune builds an autonomous AI infrastructure engineer for Linux applications, services and infrastructure, with human-approved remediation.",
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: "Sentrune",
      description: siteConfig.description,
      publisher: { "@id": `${siteConfig.url}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      name: "Sentrune",
      applicationCategory: "DeveloperApplication",
      applicationSubCategory: siteConfig.positioning,
      operatingSystem: "Linux",
      description: siteConfig.description,
      featureList: [
        "Bounded Linux diagnostic collection for failing services",
        "Evidence-backed AI root cause analysis with cited host probes",
        "Policy-checked remediation proposals with distinct human approval",
        "Independent post-execution recovery verification",
        "Tamper-evident hash-chained audit ledger",
      ],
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
