import { Section, SectionHeading } from "@/components/layout/Section";
import { TextLink } from "@/components/layout/TextLink";
import { PricingCard } from "@/components/pricing/PricingCard";
import { packages } from "@/data/pricing";

export function PricingPreview() {
  return (
    <Section labelledBy="pricing-heading">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading id="pricing-heading" title="Packages to start from">
          Pick the closest fit, then adjust it to your project.
        </SectionHeading>
        <TextLink href="/pricing">See all pricing</TextLink>
      </div>
      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {packages
          .filter((item) => item.featured)
          .map((item) => (
            <li key={item.id}>
              <PricingCard item={item} />
            </li>
          ))}
      </ul>
    </Section>
  );
}
