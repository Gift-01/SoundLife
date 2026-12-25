import { Check } from "lucide-react";

import { ButtonLink } from "@/components/layout/ButtonLink";
import { TextLink } from "@/components/layout/TextLink";
import { ServiceVisual } from "@/components/sections/ServiceVisual";
import { bookingUrl } from "@/lib/booking-params";
import { formatPackagePrice, getBookablePackages, getPriceSummary } from "@/lib/service-pricing";
import type { Service, ServiceId } from "@/types/content";

/** What a quote is for, in the line under the actions of quoted services. */
const quoteSubject: Record<ServiceId, string> = {
  "mixing-mastering": "song",
  "live-sound": "event",
  "live-recording": "session",
  "audio-systems": "space",
};

function CheckList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-h4">{title}</h3>
      <ul className="mt-4 grid gap-2.5">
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

/** Fixed-price packages with their price and timing. Full terms stay on the pricing page. */
function PackageList({ service }: { service: Service }) {
  const items = getBookablePackages(service.id);
  return (
    <div className="mt-8">
      <h3 className="text-label text-muted-foreground">Packages</h3>
      <ul className="mt-3 border-t">
        {items.map((item) => (
          <li
            key={item.id}
            className="grid gap-1 border-b py-4 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6"
          >
            <div>
              <p className="font-medium">{item.name}</p>
              <p className="text-[0.9375rem] text-muted-foreground">
                {[item.description, ...item.includes].join(" · ")}
              </p>
            </div>
            <p className="font-heading font-bold tabular-nums sm:text-right">
              {formatPackagePrice(item)}
            </p>
          </li>
        ))}
      </ul>
      <TextLink href="/pricing" className="mt-4">
        Full pricing and terms
      </TextLink>
    </div>
  );
}

/**
 * One service: what it is, how it is priced and timed, who it is for, how to start, then the
 * detail. Fixed-price services can be booked at once; the others start with a quote request,
 * and the labels say so. children appear at the end, such as the mix and master comparison.
 */
export function ServiceDetail({ service, children }: { service: Service; children?: React.ReactNode }) {
  const price = getPriceSummary(service.id);
  const isFixed = price.kind === "fixed";
  const unit = getBookablePackages(service.id).at(0)?.unit?.singular;
  const headingId = `${service.id}-heading`;

  const facts = [
    { label: "Pricing", value: isFixed ? `Fixed price per ${unit ?? "package"}` : price.note },
    {
      label: "Delivery",
      value: isFixed ? "Set by each package" : (service.deliveryTime ?? "Agreed for each project"),
    },
    { label: "Who it's for", value: service.audience },
  ];

  return (
    <section
      id={service.id}
      aria-labelledby={headingId}
      className="scroll-mt-32 py-14 first:pt-0 last:pb-0 md:py-18 lg:scroll-mt-28"
    >
      <div className="grid gap-6 md:grid-cols-5 md:gap-8 md:items-center">
        <ServiceVisual
          service={service}
          sizes="(min-width: 768px) 30vw, 100vw"
          className="aspect-[2/1] md:col-span-2 md:aspect-[16/10]"
        />
        <div className="md:col-span-3">
          <h2 id={headingId} className="text-h2">
            {service.title}
          </h2>
          <p className="mt-4 text-lead text-pretty text-muted-foreground">{service.description}</p>
        </div>
      </div>

      <dl className="mt-8 grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-3">
        {facts.map(({ label, value }) => (
          <div key={label} className="bg-card p-4 md:p-5">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-1 font-medium text-pretty">{value}</dd>
          </div>
        ))}
      </dl>

      {isFixed && <PackageList service={service} />}

      <div className="mt-8">
        <div className="flex flex-col gap-3 sm:flex-row">
          {isFixed ? (
            <>
              <ButtonLink
                href={bookingUrl({ serviceId: service.id }, "instant")}
                aria-label={`Book a package: ${service.title}`}
              >
                Book a package
              </ButtonLink>
              <ButtonLink
                href={bookingUrl({ serviceId: service.id })}
                variant="outline"
                aria-label={`Ask about your project: ${service.title}`}
              >
                Ask about your project
              </ButtonLink>
            </>
          ) : (
            <>
              <ButtonLink
                href={bookingUrl({ serviceId: service.id })}
                aria-label={`Request a quote: ${service.title}`}
              >
                Request a quote
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                Ask a question
              </ButtonLink>
            </>
          )}
        </div>
        <p className="mt-3 max-w-[40rem] text-[0.9375rem] text-pretty text-muted-foreground">
          {isFixed
            ? "Book a package at its published price, or send your files and details for a quote."
            : `Tell us about your ${quoteSubject[service.id]}. We reply with a written quote; nothing is booked until you approve it.`}
        </p>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-12">
        <CheckList title="What it includes" items={service.capabilities} />
        <div>
          <CheckList title="What you receive" items={service.deliverables} />
          {service.benefits.length > 0 && (
            <p className="mt-6 border-t pt-4 text-pretty text-muted-foreground">
              <span className="font-medium text-foreground">Why it helps: </span>
              {service.benefits.join(". ")}.
            </p>
          )}
        </div>
      </div>

      {service.quoteChecklist && (
        <div className="mt-10 rounded-lg bg-muted/60 p-5 md:p-6">
          <h3 className="text-h4">What to have ready for a quote</h3>
          <ul className="mt-3 grid gap-x-8 gap-y-1.5 text-muted-foreground sm:grid-cols-2">
            {service.quoteChecklist.map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" className="text-copper">
                  –
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {children}
    </section>
  );
}
