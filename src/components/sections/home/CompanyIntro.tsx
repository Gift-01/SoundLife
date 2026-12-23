import { Camera } from "lucide-react";

import { MediaFrame } from "@/components/layout/MediaFrame";
import { Section } from "@/components/layout/Section";
import { TextLink } from "@/components/layout/TextLink";
import { serviceAnchor, serviceMeta } from "@/components/sections/home/serviceMeta";
import { about } from "@/data/about";
import { siteImages } from "@/data/site";
import type { ServiceId } from "@/types/content";

/** Who each group usually works with Lifesound on, taken from the service descriptions. */
const clientGroups: { name: string; services: ServiceId[] }[] = [
  { name: "Recording artists and musicians", services: ["mixing-mastering", "live-recording"] },
  { name: "Churches and ministries", services: ["live-sound", "live-recording", "audio-systems"] },
  { name: "Event organisers", services: ["live-sound", "live-recording"] },
  { name: "Businesses and organisations", services: ["audio-systems", "live-sound"] },
];

/**
 * Holds the frame's shape until an authentic photograph is added as siteImages.about. It says
 * what belongs here instead of showing a stock image.
 */
function PhotoToCome() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-4 border border-dashed border-foreground/25 p-8 text-center [background-image:repeating-linear-gradient(135deg,transparent_0_14px,rgb(37_39_34/4%)_14px_15px)]">
      <Camera aria-hidden="true" strokeWidth={1.5} className="size-8 text-muted-foreground" />
      <p className="max-w-[18rem] text-[0.9375rem] text-muted-foreground">
        <strong className="block font-semibold text-foreground">Photograph to come</strong>
        The founder or team at work in the studio or at an event.
      </p>
    </div>
  );
}

export function CompanyIntro() {
  return (
    <Section
      labelledBy="intro-heading"
      divider={false}
      className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-x-12 xl:gap-x-16"
    >
      <MediaFrame
        image={siteImages.about}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="reveal order-2 aspect-[4/3] md:aspect-[16/10] lg:order-none lg:sticky lg:top-28 lg:aspect-[4/5]"
        fallback={<PhotoToCome />}
      />

      <div>
        <h2 id="intro-heading" className="reveal text-h2">
          From a single vocal to a full room, we make it sound right.
        </h2>
        <p className="mt-6 max-w-[38rem] text-lead text-muted-foreground">
          Lifesound Productions is a professional audio production and sound engineering company.{" "}
          {about.introduction}
        </p>

        <h3 className="mt-10 text-label text-muted-foreground">Who we work with</h3>
        <dl className="mt-3 border-t">
          {clientGroups.map(({ name, services }) => (
            <div key={name} className="grid gap-1 border-b py-4 sm:grid-cols-[1fr_1.15fr] sm:gap-6">
              <dt className="font-medium">{name}</dt>
              <dd className="text-muted-foreground">
                {services.map((id, index) => (
                  <span key={id}>
                    {index > 0 && ", "}
                    <a
                      href={`#${serviceAnchor(id)}`}
                      className="underline decoration-foreground/25 underline-offset-4 hover:text-foreground hover:decoration-copper"
                    >
                      {serviceMeta[id].shortTitle}
                    </a>
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>

        <TextLink href="/about" className="mt-6">
          About the company
        </TextLink>
      </div>
    </Section>
  );
}
