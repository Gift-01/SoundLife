import { PlaceholderNote } from "@/components/layout/PlaceholderNote";
import { Section, SectionHeading } from "@/components/layout/Section";
import { PricingCard } from "@/components/pricing/PricingCard";
import { QuoteCalculator } from "@/components/pricing/QuoteCalculator";
import { PageHeader } from "@/components/sections/PageHeader";
import { packages } from "@/data/pricing";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Pricing",
  description:
    "Packages for mixing, mastering, live sound, recording and audio systems, with a quotation calculator in Naira and US Dollars.",
  path: "/pricing",
});

const isMissingPrices = packages.some(({ price }) => price.NGN === null && price.USD === null);

export default function PricingPage() {
  return (
    <>
      <PageHeader title="Pricing">
        Compare packages, then build an estimate in Nigerian Naira or US Dollars.
      </PageHeader>

      <Section tone="muted" labelledBy="calculator-heading">
        <SectionHeading id="calculator-heading" title="Build an estimate" />
        {isMissingPrices && (
          <PlaceholderNote className="mt-6 max-w-3xl">
            Package names are drafts and some prices have not been set. Those items show as “on
            request”.
          </PlaceholderNote>
        )}
        <div className="mt-10">
          <QuoteCalculator />
        </div>
      </Section>

      <Section labelledBy="packages-heading">
        <SectionHeading id="packages-heading" title="Packages" />
        {services.map(({ id, title }) => (
          <section key={id} aria-labelledby={`${id}-packages`} className="mt-14">
            <h3 id={`${id}-packages`} className="border-b pb-4 text-2xl font-semibold">
              {title}
            </h3>
            <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {packages
                .filter((item) => item.serviceId === id)
                .map((item) => (
                  <li key={item.id}>
                    <PricingCard item={item} />
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </Section>
    </>
  );
}
