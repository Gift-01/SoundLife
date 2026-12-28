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

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-h4">{title}</h3>
      <ul className="mt-3 grid gap-2 text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

/** Fixed-price packages with their price and timing. Full terms stay on the pricing page. */
function PackageList({ service }: { service: Service }) {
  return (
    <div>
      <h3 className="text-h4">Packages</h3>
      <ul className="mt-3 divide-y">
        {getBookablePackages(service.id).map((item) => (
          <li key={item.id} className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:gap-x-8">
            <p className="font-medium">{item.name}</p>
            <p className="font-medium tabular-nums sm:text-right">{formatPackagePrice(item)}</p>
            <p className="text-[0.9375rem] text-pretty text-muted-foreground sm:col-span-2 sm:max-w-[34rem]">
              {item.description} {item.includes.join(". ")}.
            </p>
          </li>
        ))}
      </ul>
      <TextLink href="/pricing" className="mt-2">
        Full pricing and terms
      </TextLink>
    </div>
  );
}

type ServiceDetailProps = {
  service: Service;
  /** The service's place in the catalogue, starting at 1. */
  number: number;
  /** A demonstration, such as the mix and master comparison. */
  children?: React.ReactNode;
};

/**
 * One entry of the service catalogue. Every service has the same layout: the picture and the key
 * facts on the left; on the right the name and description, what it includes and delivers, its
 * packages (or what to prepare for a quote), and how to start. A demonstration, where there is
 * one, runs across the full width below.
 */
export function ServiceDetail({ service, number, children }: ServiceDetailProps) {
  const price = getPriceSummary(service.id);
  const isFixed = price.kind === "fixed";
  const unit = getBookablePackages(service.id).at(0)?.unit?.singular;
  const headingId = `${service.id}-heading`;

  const facts = [
    { label: "Who it's for", value: service.audience },
    { label: "Pricing", value: isFixed ? `Fixed price per ${unit ?? "package"}` : price.note },
    {
      label: "Delivery",
      value: isFixed ? "Set by each package" : (service.deliveryTime ?? "Agreed for each project"),
    },
    ...(service.benefits.length > 0
      ? [{ label: "Why it helps", value: `${service.benefits.join(". ")}.` }]
      : []),
  ];

  return (
    <section
      id={service.id}
      aria-labelledby={headingId}
      className="grid grid-cols-1 scroll-mt-32 gap-y-10 py-16 last:pb-0 md:py-20 lg:scroll-mt-18 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:py-24"
    >
      <div className="lg:col-span-7 lg:col-start-6">
        <p className="text-label text-primary tabular-nums">{String(number).padStart(2, "0")}</p>
        <h2 id={headingId} className="mt-3 text-h2">
          {service.title}
        </h2>
        <p className="mt-5 max-w-[40rem] text-lead text-muted-foreground">{service.description}</p>
      </div>

      <div className="lg:sticky lg:top-26 lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-start">
        <ServiceVisual
          service={service}
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="aspect-[3/2]"
        />
        <dl className="mt-6 divide-y">
          {facts.map(({ label, value }) => (
            <div key={label} className="grid grid-cols-[7rem_1fr] gap-4 py-3.5 text-[0.9375rem]">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="text-pretty">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="grid content-start gap-10 lg:col-span-7 lg:col-start-6">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
          <List title="What it includes" items={service.capabilities} />
          <List title="What you receive" items={service.deliverables} />
        </div>

        {isFixed && <PackageList service={service} />}
        {service.quoteChecklist && (
          <List title="What to have ready for a quote" items={service.quoteChecklist} />
        )}

        <div>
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
          <p className="mt-4 max-w-[36rem] text-[0.9375rem] text-pretty text-muted-foreground">
            {isFixed
              ? "Book a package at its published price, or send your files and details for a quote."
              : `Tell us about your ${quoteSubject[service.id]}. We reply with a written quote; nothing is booked until you approve it.`}
          </p>
        </div>
      </div>

      {children && <div className="lg:col-span-12">{children}</div>}
    </section>
  );
}
