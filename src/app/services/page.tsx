import { Container } from "@/components/layout/Container";
import { FinalCta } from "@/components/sections/FinalCta";
import { MixMasterComparison } from "@/components/sections/MixMasterComparison";
import { PageHeader } from "@/components/sections/PageHeader";
import { ServiceIndex, ServiceJumpLinks } from "@/components/sections/ServiceChooser";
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
      <PageHeader title="Find the right service for your project.">
        What each service includes, what you receive, how it is priced and how to start.
      </PageHeader>
      <ServiceIndex />
      <div className="lg:border-t">
        <ServiceJumpLinks />
        <Container className="divide-y pb-(--space-section)">
          {services.map((service, index) => (
            <ServiceDetail key={service.id} service={service} number={index + 1}>
              {service.id === "mixing-mastering" && <MixMasterComparison />}
            </ServiceDetail>
          ))}
        </Container>
      </div>
      <FinalCta variant="compact" message="Not sure which service fits? Tell us about your project." />
    </>
  );
}
