import { Info } from "lucide-react";

import { ButtonLink } from "@/components/layout/ButtonLink";
import { Section, SectionHeading } from "@/components/layout/Section";
import { TextLink } from "@/components/layout/TextLink";
import { serviceMeta } from "@/components/sections/home/serviceMeta";
import { defaultCurrency, extraCharges, getPackage, homepagePackages } from "@/data/pricing";
import { includedRevisions } from "@/data/policies";
import { services } from "@/data/services";
import { bookingUrl } from "@/lib/booking-params";
import { formatMoney } from "@/lib/format";
import type { ServicePackage } from "@/types/pricing";

const TO_CONFIRM = "To be confirmed";

const revisions = `${
  includedRevisions === null ? `Number included ${TO_CONFIRM.toLowerCase()}` : `${includedRevisions} included`
}; then $50 each. Ask within 7 days of receiving the mix`;

function price(item: ServicePackage) {
  const amount = item.price[defaultCurrency];
  return amount === null ? null : formatMoney(amount, defaultCurrency);
}

function Row({ label, value }: { label: string; value: string | null }) {
  return (
    <dl className="border-t py-3">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className={value ? "mt-0.5" : "mt-0.5 text-muted-foreground italic"}>{value ?? TO_CONFIRM}</dd>
    </dl>
  );
}

/** Rows line up across the three cards (CSS subgrid), so the packages compare at a glance. */
function PackageCard({ item, waitingPeriod, turnaround }: { item: ServicePackage; waitingPeriod: string | null; turnaround: string | null }) {
  return (
    <article
      aria-labelledby={`package-${item.id}`}
      className="reveal grid content-start rounded-lg bg-card p-5 md:p-6 min-[900px]:row-span-8 min-[900px]:grid-rows-subgrid min-[900px]:gap-0 lg:p-8"
    >
      <div>
        <h3 id={`package-${item.id}`} className="text-h4">
          {item.name}
        </h3>
        <p className="mt-1 text-pretty text-muted-foreground">{item.description}</p>
      </div>
      <p className="mt-6 mb-6">
        <span className="font-heading text-[2.25rem] leading-none font-bold tracking-tight tabular-nums lg:text-[2.75rem]">
          {price(item)}
        </span>
        {item.unit && <span className="text-muted-foreground"> per {item.unit.singular}</span>}
      </p>
      <Row label="Song length" value="Up to 10 minutes" />
      <Row label="Before work starts" value={waitingPeriod} />
      <Row label="Turnaround" value={turnaround} />
      <Row label="Revisions" value={revisions} />
      <Row label="Delivered" value="WAV for distribution, MP3 and standard stems, on full payment" />
      <ButtonLink
        href={bookingUrl({ packageId: item.id })}
        variant="outline"
        size="sm"
        className="mt-4 w-full self-end"
        aria-label={`Enquire about the ${item.name}`}
      >
        Enquire about this package
      </ButtonLink>
    </article>
  );
}

export function PricingPreview() {
  const cards = homepagePackages.flatMap(({ packageId, ...terms }) => {
    const item = getPackage(packageId);
    return item ? [{ item, ...terms }] : [];
  });
  const mastering = getPackage("mastering");
  const masteringPrice = mastering && price(mastering);
  const quoted = services.filter(({ id }) => id !== "mixing-mastering");

  return (
    <Section tone="stone" labelledBy="pricing-heading">
      <SectionHeading id="pricing-heading" title="Packages to Get Started." layout="split">
        Mixing and mastering are priced per song. Live sound, recording and installations are quoted
        for each project.
      </SectionHeading>

      <div className="mt-10 grid gap-4 min-[900px]:grid-cols-3 md:gap-6 lg:mt-14 lg:gap-8">
        {cards.map((card) => (
          <PackageCard key={card.item.id} {...card} />
        ))}
      </div>

      {masteringPrice && (
        <p className="mt-6">
          Already mixed? Mastering only is {masteringPrice} per {mastering.unit?.singular ?? "song"}.
        </p>
      )}

      <div className="mt-10 grid gap-8 border-t pt-8 lg:grid-cols-12 lg:gap-x-8">
        <h3 className="text-h4 lg:col-span-4">Good to know</h3>
        <div className="lg:col-span-8">
          <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
            {extraCharges.map(({ label, charge }) => (
              <li key={label}>
                <span className="block text-sm text-muted-foreground">{label}</span>
                {charge}
              </li>
            ))}
          </ul>
          <p className="mt-6 flex gap-3">
            <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
            A deposit is required before work begins. Final files are delivered on full payment.
          </p>
          <TextLink href="/revision-policy" className="mt-2">
            Read the revision and delivery policies
          </TextLink>
        </div>
      </div>

      <div className="mt-12 grid overflow-hidden rounded-lg bg-card md:grid-cols-3">
        {quoted.map((service) => (
          <div key={service.id} className="flex flex-col gap-4 border-b p-5 last:border-b-0 md:border-r md:border-b-0 md:last:border-r-0 lg:p-6">
            <div>
              <h3 className="text-h4">{serviceMeta[service.id].shortTitle}</h3>
              <p className="mt-1 text-[0.9375rem] text-muted-foreground">
                Quoted based on your project&apos;s requirements
              </p>
            </div>
            <ButtonLink
              href={bookingUrl({ serviceId: service.id })}
              variant="outline"
              size="sm"
              className="mt-auto self-start"
              aria-label={`Request a quote for ${service.title}`}
            >
              Request a quote
            </ButtonLink>
          </div>
        ))}
      </div>
    </Section>
  );
}
