import { Check } from "lucide-react";

import { ButtonLink } from "@/components/layout/ButtonLink";
import { currencies } from "@/data/pricing";
import { getService } from "@/data/services";
import { bookingUrl } from "@/lib/booking-params";
import { formatMoney } from "@/lib/format";
import { canBookInstantly } from "@/lib/quote";
import type { ServicePackage } from "@/types/pricing";

function PackagePrice({ item }: { item: ServicePackage }) {
  const prices = currencies.flatMap(({ code }) => {
    const amount = item.price[code];
    return amount === null ? [] : [formatMoney(amount, code)];
  });
  const unit = item.unit?.singular;

  if (prices.length === 0) {
    return (
      <>
        <p className="text-h3">On request</p>
        <p className="mt-1 text-sm text-muted-foreground">Quoted per {unit ?? "project"}</p>
      </>
    );
  }

  return (
    <>
      <p className="text-h2 tabular-nums">{prices.join(" / ")}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        {item.fixedPrice ? "" : "Starting price, "}per {unit ?? "package"}
      </p>
    </>
  );
}

type PricingCardProps = {
  item: ServicePackage;
  /** Names the service above the package, for lists that mix several services. */
  showService?: boolean;
};

/** One package, on the homepage and the Pricing page. Cards in a row line up at any length. */
export function PricingCard({ item, showService = false }: PricingCardProps) {
  const isInstant = canBookInstantly(item);

  return (
    <article className="flex h-full flex-col rounded-2xl border bg-card p-6 text-card-foreground lg:p-7">
      {showService && (
        <p className="mb-2 text-sm text-muted-foreground">{getService(item.serviceId)?.shortTitle}</p>
      )}
      <h3 className="text-h4">{item.name}</h3>
      <div className="mt-4">
        <PackagePrice item={item} />
      </div>
      <p className="mt-5 border-t pt-5 text-[0.9375rem] text-pretty text-muted-foreground">
        {item.description}
      </p>
      <ul className="mt-4 mb-8 grid gap-2.5 text-[0.9375rem]">
        {item.includes.map((feature) => (
          <li key={feature} className="flex gap-2.5">
            <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
            {feature}
          </li>
        ))}
      </ul>
      <ButtonLink
        href={bookingUrl({ packageId: item.id }, isInstant ? "instant" : "quotation")}
        variant="outline"
        className="mt-auto w-full"
        aria-label={isInstant ? `Book ${item.name}` : `Enquire about ${item.name}`}
      >
        {isInstant ? "Book now" : "Enquire"}
      </ButtonLink>
    </article>
  );
}
