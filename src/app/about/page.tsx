import { MediaFrame } from "@/components/layout/MediaFrame";
import { PlaceholderNote } from "@/components/layout/PlaceholderNote";
import { Section } from "@/components/layout/Section";
import { TextLink } from "@/components/layout/TextLink";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHeader } from "@/components/sections/PageHeader";
import { about } from "@/data/about";
import { siteImages } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { showPlaceholders } from "@/lib/placeholders";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Lifesound Productions is a professional audio production and sound solutions company serving clients in Nigeria and internationally.",
  path: "/about",
});

/** The three settings Lifesound works in. Describes the work itself, not company history. */
const settings = [
  {
    title: "The studio",
    text: "Mixing and mastering are detailed, repeatable work: balancing a vocal against the band, shaping the low end, and checking the result on more than one system before it leaves.",
  },
  {
    title: "The stage",
    text: "Live sound and multitrack recording happen once. Preparation matters: line checks, monitor mixes and a clean recording of every source, so nothing is left to luck.",
  },
  {
    title: "The space",
    text: "A sound system has to suit the room it lives in. Consultation and installation start with how the space is used; the equipment and its tuning follow from that.",
  },
];

/**
 * Stands in for a section whose content has not been supplied. Shown only when running the site
 * locally, so visitors never see it.
 */
function MissingSection({ id, title, note }: { id: string; title: string; note: string }) {
  if (!showPlaceholders) return null;
  return (
    <Section labelledBy={id} className="grid gap-6 lg:grid-cols-12 lg:gap-x-8">
      <h2 id={id} className="text-h3 lg:col-span-4">
        {title}
      </h2>
      <PlaceholderNote className="self-start lg:col-span-8">{note}</PlaceholderNote>
    </Section>
  );
}

function Background() {
  if (about.background.length === 0) {
    return (
      <MissingSection
        id="background-heading"
        title="Our story"
        note="When and how the company started, why, and how it has grown. Add it as background in data/about.ts."
      />
    );
  }
  const photo = siteImages.about;
  return (
    <Section labelledBy="background-heading" className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
      {photo && (
        <MediaFrame
          image={photo}
          fallback={null}
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="reveal aspect-[4/3] lg:col-span-5 lg:aspect-[4/5]"
        />
      )}
      <div className={cn(photo ? "lg:col-span-6 lg:col-start-7 lg:self-center" : "lg:col-span-12 lg:grid lg:grid-cols-12 lg:gap-x-8")}>
        <h2 id="background-heading" className={cn("reveal text-h2", !photo && "lg:col-span-4")}>
          Our story
        </h2>
        <div className={cn("mt-6 grid max-w-[40rem] gap-5 text-lead text-muted-foreground", !photo && "lg:col-span-8 lg:mt-0")}>
          {about.background.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}

function MissionAndVision() {
  const statements = [
    { title: "Mission", text: about.mission },
    { title: "Vision", text: about.vision },
  ].filter((item): item is { title: string; text: string } => item.text !== null);

  if (statements.length === 0) {
    return (
      <MissingSection
        id="direction-heading"
        title="Mission and vision"
        note="Approved mission and vision statements. Add them as mission and vision in data/about.ts."
      />
    );
  }
  return (
    <Section labelledBy="direction-heading">
      <h2 id="direction-heading" className="sr-only">
        Mission and vision
      </h2>
      <dl className="grid gap-12 md:grid-cols-2 md:gap-x-12 lg:gap-x-16">
        {statements.map(({ title, text }) => (
          <div key={title} className="reveal">
            <dt className="text-label text-muted-foreground">{title}</dt>
            <dd className="mt-4 text-h3 font-medium text-pretty">{text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function HowWeWork() {
  const { statement, principles } = about.philosophy;
  return (
    <Section tone="stone" labelledBy="philosophy-heading" className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
      <div className="lg:col-span-4">
        <div className="reveal lg:sticky lg:top-30">
          <h2 id="philosophy-heading" className="text-h2">
            How we work
          </h2>
          <p className="mt-5 text-lead text-muted-foreground">{statement}</p>
        </div>
      </div>
      <ul className="grid gap-x-10 md:grid-cols-2 lg:col-span-8">
        {principles.map(({ title, text }) => (
          <li key={title} className="reveal border-t border-foreground/15 py-6 md:py-8">
            <h3 className="text-h4">{title}</h3>
            <p className="mt-2 text-pretty text-muted-foreground">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Founder() {
  const { founder } = about;
  if (!founder) {
    return (
      <MissingSection
        id="founder-heading"
        title="Founder and lead engineer"
        note="The founder's name, role, a short biography and technical experience (training, roles, and the consoles, software and systems they use), plus a portrait in siteImages.founder."
      />
    );
  }
  const portrait = siteImages.founder;
  return (
    <Section labelledBy="founder-heading" className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
      {portrait && (
        <MediaFrame
          image={portrait}
          fallback={null}
          sizes="(min-width: 1024px) 35vw, 100vw"
          className="reveal aspect-[4/5] max-h-[40rem] lg:col-span-5"
        />
      )}
      <div className={cn("reveal", portrait ? "lg:col-span-6 lg:col-start-7 lg:self-center" : "lg:col-span-8")}>
        <p className="text-label text-muted-foreground">Founder and lead engineer</p>
        <h2 id="founder-heading" className="mt-3 text-h2">
          {founder.name}
        </h2>
        {founder.role !== "Founder and lead engineer" && (
          <p className="mt-2 font-medium">{founder.role}</p>
        )}
        <div className="mt-6 grid max-w-[40rem] gap-5 text-muted-foreground">
          {founder.biography.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {founder.technicalExperience.length > 0 && (
          <>
            <h3 className="mt-10 text-label text-muted-foreground">Technical experience</h3>
            <ul className="mt-3 border-t">
              {founder.technicalExperience.map((item) => (
                <li key={item} className="border-b py-3">
                  {item}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </Section>
  );
}

function StudioStageSpace() {
  return (
    <Section labelledBy="settings-heading">
      <div className="reveal flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
        <h2 id="settings-heading" className="max-w-2xl text-h2">
          Studio, stage and space.
        </h2>
        <TextLink href="/services" className="shrink-0">
          Explore the services
        </TextLink>
      </div>
      <ul className="mt-10 grid gap-x-10 md:grid-cols-3 lg:mt-14">
        {settings.map(({ title, text }) => (
          <li key={title} className="reveal border-t py-6 md:py-8">
            <h3 className="text-h3">{title}</h3>
            <p className="mt-3 text-pretty text-muted-foreground">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Clients() {
  if (about.clients.length === 0) {
    return (
      <MissingSection
        id="clients-heading"
        title="Selected clients and collaborations"
        note="Names of clients who have agreed to be listed. Add them as clients in data/about.ts. The section stays hidden until then."
      />
    );
  }
  return (
    <Section labelledBy="clients-heading" className="grid gap-8 lg:grid-cols-12 lg:gap-x-8">
      <h2 id="clients-heading" className="reveal text-h3 lg:col-span-4">
        Selected clients and collaborations
      </h2>
      <ul className="reveal grid gap-x-8 sm:grid-cols-2 lg:col-span-8">
        {about.clients.map(({ name, url }) => (
          <li key={name} className="border-t py-4 font-medium">
            {url ? (
              <a href={url} className="underline decoration-copper underline-offset-4">
                {name}
              </a>
            ) : (
              name
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHeader title="Sound is the craft. Engineering is the discipline.">
        An audio production and sound solutions company working in the studio, on stage and in the
        buildings where people gather to listen.
      </PageHeader>
      <Background />
      <MissionAndVision />
      <HowWeWork />
      <Founder />
      <StudioStageSpace />
      <Clients />
      <FinalCta variant="compact" message="Have a song, an event or a space in mind? Tell us about it." />
    </>
  );
}
