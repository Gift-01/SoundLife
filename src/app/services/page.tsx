import { Section } from "@/components/layout/Section";
import { FinalCta } from "@/components/sections/FinalCta";
import { MixMasterComparison } from "@/components/sections/MixMasterComparison";
import { PageHeader } from "@/components/sections/PageHeader";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Professional audio mixing and mastering, live sound engineering, live multitrack recording, and church and venue sound system consultation in Nigeria.",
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
          <ServiceDetail key={service.id} service={service}>
            {service.id === "mixing-mastering" && <MixMasterComparison />}
          </ServiceDetail>
        ))}
      </Section>
      <FinalCta />
    </>
  );
}
