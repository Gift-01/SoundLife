import { MediaFrame } from "@/components/layout/MediaFrame";
import { Section, SectionHeading } from "@/components/layout/Section";
import { about } from "@/data/about";
import { siteImages } from "@/data/site";
import { homeImage } from "@/lib/home-images";

/** Who Lifesound is and what working together involves, straight after the hero. */
export function StudioIntro() {
  const photo = siteImages.about ?? homeImage("productionProcess");

  return (
    <Section id="studio" labelledBy="studio-heading">
      <SectionHeading
        id="studio-heading"
        eyebrow="Inside Lifesound"
        title="Creative ears, technical discipline."
        layout="split"
      >
        {about.introduction}
      </SectionHeading>

      {photo && (
        <MediaFrame
          image={photo}
          fallback={null}
          sizes="(min-width: 1400px) 1320px, 100vw"
          className="reveal mt-12 aspect-[4/3] md:aspect-[2/1] lg:mt-16"
        />
      )}

      <dl className="reveal mt-12 grid gap-x-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {about.facts.map(({ label, text }) => (
          <div key={label} className="border-t py-5 lg:pb-0">
            <dt className="text-h4">{label}</dt>
            <dd className="mt-2 text-[0.9375rem] text-pretty text-muted-foreground">{text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
