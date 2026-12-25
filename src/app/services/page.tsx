import { Section } from "@/components/layout/Section";
import { FinalCta } from "@/components/sections/FinalCta";
import { MixMasterComparison } from "@/components/sections/MixMasterComparison";
import { PageHeader } from "@/components/sections/PageHeader";
import { ServiceChooser, ServiceJumpLinks } from "@/components/sections/ServiceChooser";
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
      <Section className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-12">
        <ServiceChooser className="lg:col-span-4 xl:col-span-3" />
        <div className="min-w-0 lg:col-span-8 xl:col-span-9">
          <ServiceJumpLinks />
          <div className="mt-10 divide-y lg:mt-0">
            {services.map((service) => (
              <ServiceDetail key={service.id} service={service}>
                {service.id === "mixing-mastering" && <MixMasterComparison />}
              </ServiceDetail>
            ))}
          </div>
        </div>
      </Section>
      <FinalCta variant="compact" message="Not sure which service fits? Tell us about your project." />
    </>
  );
}
