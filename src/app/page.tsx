import type { Metadata } from "next";

import { CapabilityTicker } from "@/components/sections/home/CapabilityTicker";
import { Hero } from "@/components/sections/home/Hero";
import { HomePricing } from "@/components/sections/home/HomePricing";
import { MeetTheEngineer } from "@/components/sections/home/MeetTheEngineer";
import { ProjectEnquiry } from "@/components/sections/home/ProjectEnquiry";
import { StudioIntro } from "@/components/sections/home/StudioIntro";
import { WorkShowcase } from "@/components/sections/home/WorkShowcase";
import { site } from "@/data/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  description: site.description,
  slogan: site.statement,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <CapabilityTicker />
      <StudioIntro />
      <WorkShowcase />
      <HomePricing />
      <MeetTheEngineer />
      <ProjectEnquiry />
    </>
  );
}
