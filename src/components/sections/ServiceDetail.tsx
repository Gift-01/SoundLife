import { Check } from "lucide-react";

import { ButtonLink } from "@/components/layout/ButtonLink";
import { ServiceVisual } from "@/components/sections/ServiceVisual";
import { defaultCurrency, getStartingPackage } from "@/data/pricing";
import { bookingUrl, hasInstantBooking } from "@/lib/booking-params";
import { formatMoney } from "@/lib/format";
import type { Service } from "@/types/content";

function CheckList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-semibold">{title}</h3>
      <ul className="mt-3 grid gap-2">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function startingPrice(serviceId: string) {
  const item = getStartingPackage(serviceId, defaultCurrency);
  const amount = item?.price[defaultCurrency] ?? null;
  if (!item || amount === null) return "On request";
  return `From ${formatMoney(amount, defaultCurrency)}${item.unit ? ` per ${item.unit.singular}` : ""}`;
}

/** children appear after the actions, such as the mix and master comparison for mixing. */
export function ServiceDetail({ service, children }: { service: Service; children?: React.ReactNode }) {
  const isInstant = hasInstantBooking(service.id);
  const quotationUrl = bookingUrl({ serviceId: service.id });

  return (
    <section
      id={service.id}
      aria-labelledby={`${service.id}-heading`}
      className="grid scroll-mt-18 gap-10 py-16 first:pt-0 last:pb-0 lg:grid-cols-2 lg:gap-20"
    >
      <div className="lg:sticky lg:top-28 lg:self-start">
        <ServiceVisual service={service} />
      </div>
      <div>
        <h2 id={`${service.id}-heading`} className="text-display text-2xl sm:text-3xl">
          {service.title}
        </h2>
        <p className="mt-5 text-lg text-pretty text-muted-foreground">{service.description}</p>
        <dl className="mt-6 grid gap-3 border-y py-5">
          <div className="grid gap-x-6 sm:grid-cols-[9rem_1fr]">
            <dt className="text-muted-foreground">Price</dt>
            <dd className="font-semibold">{startingPrice(service.id)}</dd>
          </div>
          <div className="grid gap-x-6 sm:grid-cols-[9rem_1fr]">
            <dt className="text-muted-foreground">Delivery time</dt>
            <dd className="font-semibold">{service.deliveryTime ?? "Agreed for each project"}</dd>
          </div>
        </dl>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <CheckList title="What it covers" items={service.capabilities} />
          <div className="grid content-start gap-8">
            <CheckList title="What you receive" items={service.deliverables} />
            <CheckList title="Why it helps" items={service.benefits} />
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink
            href={isInstant ? bookingUrl({ serviceId: service.id }, "instant") : quotationUrl}
            aria-label={`Book this service: ${service.title}`}
          >
            Book this service
          </ButtonLink>
          <ButtonLink
            href={isInstant ? quotationUrl : "/contact"}
            variant="outline"
            aria-label={`Enquire about ${service.title}`}
          >
            Enquire
          </ButtonLink>
        </div>
        {children}
      </div>
    </section>
  );
}
