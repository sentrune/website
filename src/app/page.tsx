import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { OperationsSection } from "@/components/home/OperationsSection";
import { SpecialistSection } from "@/components/home/SpecialistSection";
import { IncidentSection } from "@/components/home/IncidentSection";
import { GovernedRemediation } from "@/components/home/GovernedRemediation";
import { ArchitectureSection } from "@/components/home/ArchitectureSection";
import { HomeCTA } from "@/components/home/HomeCTA";
import { siteConfig } from "@/config/site";
import "./home.css";

const title = "Sentrune — AI Infrastructure Engineer for Linux Applications";
const description =
  "Sentrune is an AI infrastructure engineer for applications and services running on Linux. It monitors service health, coordinates specialist AI investigations, governs remediation and verifies recovery.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    title,
    description,
    url: "/",
    images: [
      {
        url: siteConfig.ogImage.path,
        width: siteConfig.ogImage.width,
        height: siteConfig.ogImage.height,
        alt: siteConfig.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [siteConfig.ogImage.path],
  },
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
        "Sentrune builds an autonomous AI infrastructure engineer for applications and services running on Linux, with specialist AI investigation and human-approved remediation.",
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description,
      publisher: { "@id": `${siteConfig.url}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      name: "Sentrune",
      applicationCategory: "DeveloperApplication",
      applicationSubCategory: "AI SRE for Linux applications and services",
      operatingSystem: "Linux",
      description,
      featureList: [
        "AI incident investigation with specialist agents and bounded Linux diagnostics",
        "Evidence-backed root cause analysis with cited host probes",
        "Policy-checked remediation proposals with distinct human authorization",
        "Controlled execution through Edge on customer-owned hosts",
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
    <div className="hp">
      <HomeHero />
      <OperationsSection />
      <SpecialistSection />
      <GovernedRemediation />
      <IncidentSection />
      <ArchitectureSection />
      <HomeCTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </div>
  );
}
