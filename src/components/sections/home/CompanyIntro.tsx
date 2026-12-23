import { MediaFrame } from "@/components/layout/MediaFrame";
import { Section } from "@/components/layout/Section";
import { TextLink } from "@/components/layout/TextLink";
import { serviceAnchor, serviceMeta } from "@/components/sections/home/serviceMeta";
import { about } from "@/data/about";
import { siteImages } from "@/data/site";
import { cn } from "@/lib/utils";
import type { ServiceId } from "@/types/content";

/** Who each group usually works with Lifesound on, taken from the service descriptions. */
const clientGroups: { name: string; services: ServiceId[] }[] = [
  { name: "Recording artists and musicians", services: ["mixing-mastering", "live-recording"] },
  { name: "Churches and ministries", services: ["live-sound", "live-recording", "audio-systems"] },
  { name: "Event organisers and production companies", services: ["live-sound", "live-recording"] },
  { name: "Businesses and organisations", services: ["audio-systems", "live-sound"] },
];

function ClientGroups() {
  return (
    <div>
      <h3 className="text-label text-muted-foreground">Who we work with</h3>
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
    </div>
  );
}

/**
 * With a photograph (siteImages.about in data/site.ts) the section is photo and text side by
 * side. Without one it is text and the client groups side by side, so nothing unfinished shows.
 */
export function CompanyIntro() {
  const hasPhoto = siteImages.about !== null;

  return (
    <Section
      labelledBy="intro-heading"
      divider={false}
      className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-x-12 xl:gap-x-16"
    >
      {hasPhoto && (
        <MediaFrame
          image={siteImages.about}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="reveal order-2 aspect-[4/3] md:aspect-[16/10] lg:order-none lg:sticky lg:top-28 lg:aspect-[4/5]"
          fallback={null}
        />
      )}

      <div className={cn(!hasPhoto && "lg:sticky lg:top-28")}>
        <h2 id="intro-heading" className="reveal text-h2">
          From a single vocal to a full room, we make it sound right.
        </h2>
        <p className="mt-6 max-w-[38rem] text-lead text-muted-foreground">
          Lifesound Productions is a professional audio production and sound engineering company.{" "}
          {about.introduction}
        </p>
        {hasPhoto && (
          <div className="mt-10">
            <ClientGroups />
          </div>
        )}
        <TextLink href="/about" className="mt-6">
          About the company
        </TextLink>
      </div>

      {!hasPhoto && (
        <div className="reveal lg:pt-2">
          <ClientGroups />
        </div>
      )}
    </Section>
  );
}
