import { Section, SectionHeading } from "@/components/layout/Section";
import { TextLink } from "@/components/layout/TextLink";
import { ServiceVisual } from "@/components/sections/ServiceVisual";
import { services } from "@/data/services";

export function ServicesOverview() {
  return (
    <Section tone="muted" labelledBy="services-heading">
      <SectionHeading id="services-heading" title="Four ways we can help">
        In the studio, on stage, on location or in your building.
      </SectionHeading>
      <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {services.map((service) => (
          <li key={service.id}>
            <ServiceVisual service={service} />
            <h3 className="mt-6 text-2xl font-semibold text-balance">{service.title}</h3>
            <p className="mt-2 text-lg text-pretty text-muted-foreground">{service.summary}</p>
            <TextLink
              href={`/services#${service.id}`}
              className="mt-3"
              aria-label={`Learn more about ${service.title}`}
            >
              Learn more
            </TextLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}
