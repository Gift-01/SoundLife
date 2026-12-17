import { PlaceholderNote } from "@/components/layout/PlaceholderNote";
import { Section, SectionHeading } from "@/components/layout/Section";
import { TextLink } from "@/components/layout/TextLink";
import { PricingCard } from "@/components/pricing/PricingCard";
import { QuoteCalculator } from "@/components/pricing/QuoteCalculator";
import { PageHeader } from "@/components/sections/PageHeader";
import { extraCharges, packages } from "@/data/pricing";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Pricing",
  description:
    "Packages for mixing, mastering, live sound, recording and audio systems, with a quotation calculator in Naira and US Dollars.",
  path: "/pricing",
});

const hasNairaPrices = packages.some(({ price }) => price.NGN !== null);

export default function PricingPage() {
  return (
    <>
      <PageHeader title="Pricing">
        Mixing and mastering have set prices. Live sound, recording and audio systems are quoted for
        each project.
      </PageHeader>

      <Section labelledBy="calculator-heading">
        <SectionHeading id="calculator-heading" title="Build an estimate" />
        {!hasNairaPrices && (
          <PlaceholderNote className="mt-6 max-w-3xl">
            Naira prices have not been supplied yet, so they show as “on request”. The list of add-on
            services is also needed.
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

      <Section labelledBy="charges-heading" className="grid gap-10 lg:grid-cols-2">
        <SectionHeading id="charges-heading" title="Extra charges to know about">
          The calculator does not include these, because they depend on your files.
        </SectionHeading>
        <div>
          <dl className="border-t">
            {extraCharges.map(({ label, charge }) => (
              <div key={label} className="flex flex-wrap justify-between gap-x-6 border-b py-4">
                <dt>{label}</dt>
                <dd className="font-semibold">{charge}</dd>
              </div>
            ))}
          </dl>
          <TextLink href="/terms" className="mt-6">
            Read the terms
          </TextLink>
        </div>
      </Section>
    </>
  );
}
