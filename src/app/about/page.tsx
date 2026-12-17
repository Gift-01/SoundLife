import Image from "next/image";

import { PlaceholderNote } from "@/components/layout/PlaceholderNote";
import { Section, SectionHeading } from "@/components/layout/Section";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHeader } from "@/components/sections/PageHeader";
import { about } from "@/data/about";
import { services } from "@/data/services";
import { siteImages } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Lifesound Productions is a professional audio production and sound solutions company serving clients in Nigeria and internationally.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader title="Sound is the craft. Engineering is the discipline.">
        Lifesound Productions is a professional audio production and sound solutions company.
      </PageHeader>

      <Section labelledBy="background-heading" className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <SectionHeading id="background-heading" title="Who we are" />
        <div className="text-lg">
          <p className="text-pretty">{about.introduction}</p>
          <PlaceholderNote className="mt-6">{about.backgroundNote}</PlaceholderNote>
          {siteImages.about && (
            <Image
              src={siteImages.about.src}
              alt={siteImages.about.alt}
              width={1200}
              height={800}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="mt-8 h-auto w-full rounded-xl"
            />
          )}
        </div>
      </Section>

      <Section tone="stone" labelledBy="direction-heading">
        <h2 id="direction-heading" className="sr-only">
          Mission, vision and philosophy
        </h2>
        <dl className="grid gap-10 md:grid-cols-3">
          {about.direction.map(({ title, text, isPlaceholder }) => (
            <div key={title} className="border-t border-foreground/15 pt-6">
              <dt className="text-display text-2xl">{title}</dt>
              <dd className="mt-4 text-lg text-pretty text-muted-foreground">
                {isPlaceholder ? <PlaceholderNote>{text}</PlaceholderNote> : text}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section labelledBy="founder-heading" className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="relative flex aspect-[4/5] max-h-128 items-end surface-stone overflow-hidden rounded-xl p-6">
          {siteImages.founder ? (
            <Image
              src={siteImages.founder.src}
              alt={siteImages.founder.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          ) : (
            <PlaceholderNote>A portrait of the founder goes here.</PlaceholderNote>
          )}
        </div>
        <div className="self-center">
          <SectionHeading id="founder-heading" title="Founder and lead engineer" />
          <div className="mt-8 grid gap-4">
            {about.founderNotes.map((note) => (
              <PlaceholderNote key={note}>{note}</PlaceholderNote>
            ))}
          </div>
        </div>
      </Section>

      <Section labelledBy="capabilities-heading">
        <SectionHeading id="capabilities-heading" title="What we can do" />
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ id, title, capabilities }) => (
            <div key={id}>
              <h3 className="text-lg font-semibold text-balance">{title}</h3>
              <ul className="mt-4 divide-y border-y">
                {capabilities.map((capability) => (
                  <li key={capability} className="py-3">
                    {capability}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section labelledBy="clients-heading" className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <SectionHeading id="clients-heading" title="Selected clients and collaborations" />
        <PlaceholderNote className="self-center text-base">{about.clientsNote}</PlaceholderNote>
      </Section>

      <FinalCta />
    </>
  );
}
