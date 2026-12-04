import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { WhyAlertsFail } from "@/components/sections/WhyAlertsFail";
import { WorkflowStory } from "@/components/sections/WorkflowStory";
import { EvidenceBoundary } from "@/components/sections/EvidenceBoundary";
import { GovernedRemediation } from "@/components/sections/GovernedRemediation";
import { CustomerInfrastructure } from "@/components/sections/CustomerInfrastructure";
import { AICapabilities } from "@/components/sections/AICapabilities";
import { SecurityHighlights } from "@/components/sections/SecurityHighlights";
import { GettingStarted } from "@/components/sections/GettingStarted";
import { FinalCTA } from "@/components/sections/FinalCTA";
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
        "Sentrune builds AI infrastructure engineering software for Linux servers, with human-governed remediation.",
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
      <Hero />
      <TrustStrip />
      <WhyAlertsFail />
      <WorkflowStory />
      <EvidenceBoundary />
      <GovernedRemediation />
      <CustomerInfrastructure />
      <AICapabilities />
      <SecurityHighlights />
      <GettingStarted />
      <FinalCTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
