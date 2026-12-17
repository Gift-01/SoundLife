import { Section } from "@/components/layout/Section";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHeader } from "@/components/sections/PageHeader";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Music mixing and mastering, live sound reinforcement, live multitrack recording, and audio systems consultation and installation.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Audio services for the studio, the stage and the space.">
        Choose a service to see what it includes and what you receive.
      </PageHeader>
      <Section className="divide-y">
        {services.map((service) => (
          <ServiceDetail key={service.id} service={service} />
        ))}
      </Section>
      <FinalCta />
    </>
  );
}
