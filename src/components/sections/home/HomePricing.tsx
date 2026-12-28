import { Section, SectionHeading } from "@/components/layout/Section";
import { TextLink } from "@/components/layout/TextLink";
import { PricingCard } from "@/components/pricing/PricingCard";
import { QuickQuote } from "@/components/sections/home/QuickQuote";
import { getBookablePackages } from "@/lib/service-pricing";

/** The fixed-price packages, cheapest first. */
const fixedPackages = getBookablePackages("mixing-mastering");

export function HomePricing() {
  return (
    <>
      <Section id="pricing" labelledBy="pricing-heading">
        <SectionHeading
          id="pricing-heading"
          title="Pricing"
          action={<TextLink href="/pricing">Full pricing and terms</TextLink>}
        >
          Mixing and mastering have published prices per song. Live sound, recording and audio
          systems are quoted for each project.
        </SectionHeading>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 xl:grid-cols-4">
          {fixedPackages.map((item) => (
            <li key={item.id} className="reveal">
              <PricingCard item={item} />
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="estimate"
        tone="silver"
        labelledBy="estimate-heading"
        className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-16"
      >
        <SectionHeading id="estimate-heading" title="Instant estimate" className="lg:col-span-5 lg:self-start">
          Choose a package and the number of songs. The written quote confirms the final price.
        </SectionHeading>
        <div className="reveal lg:col-span-7">
          <QuickQuote />
        </div>
      </Section>
    </>
  );
}
