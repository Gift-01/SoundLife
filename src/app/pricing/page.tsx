import { PlaceholderNote } from "@/components/layout/PlaceholderNote";
import { Section, SectionHeading } from "@/components/layout/Section";
import { TextLink } from "@/components/layout/TextLink";
import { PricingCard } from "@/components/pricing/PricingCard";
import { QuoteCalculator } from "@/components/pricing/QuoteCalculator";
import { PageHeader } from "@/components/sections/PageHeader";
import { extraCharges, packages } from "@/data/pricing";
import { pageMetadata } from "@/lib/metadata";
import { canBookInstantly } from "@/lib/quote";
import { getBookablePackages } from "@/lib/service-pricing";

export const metadata = pageMetadata({
  title: "Pricing",
  description:
    "Packages for mixing, mastering, live sound, recording and audio systems, with a quotation calculator in Naira and US Dollars.",
  path: "/pricing",
});

const hasNairaPrices = packages.some(({ price }) => price.NGN !== null);

/** Two groups, so that visitors can see at once what has a price and what needs a quote. */
const packageGroups = [
  {
    id: "fixed-packages",
    title: "Mixing and mastering, at a fixed price",
    items: getBookablePackages("mixing-mastering"),
    showService: false,
  },
  {
    id: "quoted-packages",
    title: "Live sound, recording and audio systems, by quote",
    items: packages.filter((item) => !canBookInstantly(item)),
    showService: true,
  },
];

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

      <Section tone="silver" labelledBy="packages-heading">
        <SectionHeading id="packages-heading" title="Packages" />
        {packageGroups.map(({ id, title, items, showService }) => (
          <section key={id} aria-labelledby={id} className="mt-12 lg:mt-16">
            <h3 id={id} className="text-h3">
              {title}
            </h3>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {items.map((item) => (
                <li key={item.id}>
                  <PricingCard item={item} showService={showService} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Section>

      <Section labelledBy="charges-heading" className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-16">
        <SectionHeading id="charges-heading" title="Extra charges to know about" className="lg:col-span-5 lg:self-start">
          The calculator does not include these, because they depend on your files.
        </SectionHeading>
        <div className="lg:col-span-7">
          <dl className="border-t">
            {extraCharges.map(({ label, charge }) => (
              <div key={label} className="flex flex-wrap justify-between gap-x-6 border-b py-4">
                <dt>{label}</dt>
                <dd className="font-medium">{charge}</dd>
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
