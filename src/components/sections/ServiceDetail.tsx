import { Check } from "lucide-react";

import { ButtonLink } from "@/components/layout/ButtonLink";
import { ServiceVisual } from "@/components/sections/ServiceVisual";
import type { Service } from "@/types/content";

function CheckList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-semibold">{title}</h3>
      <ul className="mt-3 grid gap-2">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <Check aria-hidden="true" className="mt-1 size-4 shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ServiceDetail({ service }: { service: Service }) {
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
        <h2 id={`${service.id}-heading`} className="text-display text-3xl sm:text-4xl">
          {service.title}
        </h2>
        <p className="mt-5 text-lg text-pretty text-muted-foreground">{service.description}</p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <CheckList title="What it covers" items={service.capabilities} />
          <div className="grid content-start gap-8">
            <CheckList title="What you receive" items={service.deliverables} />
            <CheckList title="Why it helps" items={service.benefits} />
          </div>
        </div>
        <ButtonLink
          href={`/booking?service=${service.id}`}
          className="mt-10"
          aria-label={`Enquire about ${service.title}`}
        >
          Enquire about this service
        </ButtonLink>
      </div>
    </section>
  );
}
