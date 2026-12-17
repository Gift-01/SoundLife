import { PlaceholderNote } from "@/components/layout/PlaceholderNote";
import { Section } from "@/components/layout/Section";
import { PortfolioGallery } from "@/components/portfolio/PortfolioGallery";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHeader } from "@/components/sections/PageHeader";
import { projects } from "@/data/portfolio";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Our Works",
  description:
    "Listen to mixing, mastering, live recording and live sound projects by Lifesound Productions.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHeader title="Our works">
        Mixing, mastering, live recording, live sound and audio systems. Press play to listen.
      </PageHeader>
      <Section>
        {projects.some((project) => project.isPlaceholder) && (
          <PlaceholderNote className="mb-10 max-w-3xl">
            Projects marked as placeholders are not client work. Their audio was made for this website
            to show how the portfolio works.
          </PlaceholderNote>
        )}
        <h2 className="sr-only">Projects</h2>
        <PortfolioGallery projects={projects} />
      </Section>
      <FinalCta />
    </>
  );
}
