import { Check } from "lucide-react";

import { ButtonLink } from "@/components/layout/ButtonLink";
import { formatMoney } from "@/lib/format";
import type { Currency, ServicePackage } from "@/types/pricing";

const currencyOrder: Currency[] = ["NGN", "USD"];

function PackagePrice({ item }: { item: ServicePackage }) {
  const prices = currencyOrder.flatMap((currency) => {
    const amount = item.price[currency];
    return amount === null ? [] : [formatMoney(amount, currency)];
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
  return (
    <article className="flex h-full flex-col rounded-2xl border bg-card p-7 text-card-foreground">
      <h3 className="text-xl font-semibold">{item.name}</h3>
      <p className="mt-1 text-muted-foreground">{item.description}</p>
      <div className="mt-6">
        <PackagePrice item={item} />
      </div>
      <ul className="mt-6 mb-8 grid gap-3">
        {item.includes.map((feature) => (
          <li key={feature} className="flex gap-3">
            <Check aria-hidden="true" className="mt-1 size-4 shrink-0" />
            {feature}
          </li>
        ))}
      </ul>
      <ButtonLink
        href={`/booking?package=${item.id}`}
        variant="outline"
        className="mt-auto w-full"
        aria-label={`Enquire about ${item.name}`}
      >
        Enquire
      </ButtonLink>
    </article>
  );
}
