import type { Metadata } from "next";

import { FinalCta } from "@/components/sections/FinalCta";
import { Testimonials } from "@/components/sections/Testimonials";
import { AudioShowcase } from "@/components/sections/home/AudioShowcase";
import { CompanyIntro } from "@/components/sections/home/CompanyIntro";
import { FeaturedProjects } from "@/components/sections/home/FeaturedProjects";
import { Hero } from "@/components/sections/home/Hero";
import { HowItWorks } from "@/components/sections/home/HowItWorks";
import { PricingPreview } from "@/components/sections/home/PricingPreview";
import { ServicesOverview } from "@/components/sections/home/ServicesOverview";
import { WhyChooseUs } from "@/components/sections/home/WhyChooseUs";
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
      <AudioShowcase />
      <CompanyIntro />
      <ServicesOverview />
      <FeaturedProjects />
      <WhyChooseUs />
      <PricingPreview />
      <Testimonials />
      <HowItWorks />
      <FinalCta />
    </>
  );
}
