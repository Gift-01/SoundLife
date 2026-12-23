import { Check } from "lucide-react";

import { ButtonLink } from "@/components/layout/ButtonLink";
import { currencies } from "@/data/pricing";
import { bookingUrl } from "@/lib/booking-params";
import { formatMoney } from "@/lib/format";
import { canBookInstantly } from "@/lib/quote";
import type { ServicePackage } from "@/types/pricing";

function PackagePrice({ item }: { item: ServicePackage }) {
  const prices = currencies.flatMap(({ code }) => {
    const amount = item.price[code];
    return amount === null ? [] : [formatMoney(amount, code)];
  });

  if (prices.length === 0) return <p className="text-2xl font-semibold">Price on request</p>;

  return (
    <p>
      {!item.fixedPrice && <span className="text-muted-foreground">From </span>}
      <span className="text-2xl font-semibold">{prices.join(" / ")}</span>
      {item.unit && <span className="text-muted-foreground"> per {item.unit.singular}</span>}
    </p>
  );
}

export function PricingCard({ item }: { item: ServicePackage }) {
  const isInstant = canBookInstantly(item);

  return (
    <article className="flex h-full flex-col rounded-xl border bg-card p-7 text-card-foreground">
      <h3 className="text-xl font-semibold">{item.name}</h3>
      <p className="mt-1 text-muted-foreground">{item.description}</p>
      <div className="mt-6">
        <PackagePrice item={item} />
      </div>
      <ul className="mt-6 mb-8 grid gap-3">
        {item.includes.map((feature) => (
          <li key={feature} className="flex gap-3">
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
