import { ButtonLink } from "@/components/layout/ButtonLink";
import { Section, SectionHeading } from "@/components/layout/Section";
import { TextLink } from "@/components/layout/TextLink";
import { serviceAnchor, serviceMeta } from "@/components/sections/home/serviceMeta";
import { ServiceVisual } from "@/components/sections/ServiceVisual";
import { defaultCurrency, getStartingPackage } from "@/data/pricing";
import { services } from "@/data/services";
import { bookingUrl } from "@/lib/booking-params";
import { formatMoney } from "@/lib/format";
import type { Service } from "@/types/content";

/** The published starting price, or how the service is quoted when it has none. */
function PriceNote({ service }: { service: Service }) {
  const starting = getStartingPackage(service.id, defaultCurrency);
  const amount = starting?.price[defaultCurrency];

  if (!starting?.fixedPrice || amount == null) {
    return (
      <p>
        <span className="block text-sm text-muted-foreground">Pricing</span>
        {serviceMeta[service.id].quoteNote}
      </p>
    );
  }
  return (
    <p>
      <span className="block text-sm text-muted-foreground">Starting price</span>
      <span className="font-heading text-xl font-bold tabular-nums">
        {formatMoney(amount, defaultCurrency)}
      </span>
      {starting.unit && <span className="text-muted-foreground"> per {starting.unit.singular}</span>}
    </p>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const { enquiryLabel } = serviceMeta[service.id];
  const headingId = `${serviceAnchor(service.id)}-heading`;

  return (
    <article
      id={serviceAnchor(service.id)}
      aria-labelledby={headingId}
      className="group flex h-full flex-col overflow-hidden rounded-lg bg-card"
    >
      <div className="overflow-hidden">
        <ServiceVisual
          service={service}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="aspect-[16/10] rounded-none border-b bg-card transition-transform duration-400 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6 lg:p-8">
        <p aria-hidden="true" className="text-label text-primary">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 id={headingId} className="mt-2 text-h3">
          {service.title}
        </h3>
        <p className="mt-3 max-w-[34rem] text-pretty text-muted-foreground">{service.summary}</p>
        <div className="mt-5 border-t pt-4">
          <PriceNote service={service} />
          {service.acceptsAudio && (
            <p className="mt-2 text-[0.9375rem] text-muted-foreground">
              You can attach MP3 or WAV files to your enquiry.
            </p>
          )}
        </div>
        <div className="mt-auto flex flex-col gap-2 pt-6 lg:flex-row lg:items-center lg:gap-6">
          <ButtonLink
            href={bookingUrl({ serviceId: service.id })}
            className="w-full lg:w-auto"
          >
            {enquiryLabel}
          </ButtonLink>
          <TextLink
            href={`/services#${service.id}`}
            aria-label={`Learn more about ${service.title}`}
            className="self-start whitespace-nowrap"
          >
            Learn more
          </TextLink>
        </div>
      </div>
    </article>
  );
}

export function ServicesOverview() {
  return (
    <Section tone="stone" labelledBy="services-heading">
      <SectionHeading id="services-heading" title="Complete Audio Solutions." layout="split">
        From studio production to live sound and professional audio installations, we bring
        clarity, precision and expertise to every project.
      </SectionHeading>
      <ul className="mt-10 grid gap-4 md:grid-cols-2 md:gap-6 lg:mt-14 lg:gap-8">
        {services.map((service, index) => (
          <li key={service.id} className="reveal">
            <ServiceCard service={service} index={index} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
