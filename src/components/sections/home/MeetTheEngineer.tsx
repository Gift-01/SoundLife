import { MediaFrame } from "@/components/layout/MediaFrame";
import { PlaceholderNote } from "@/components/layout/PlaceholderNote";
import { Section } from "@/components/layout/Section";
import { about } from "@/data/about";
import { siteImages } from "@/data/site";
import { homeImage } from "@/lib/home-images";
import { showPlaceholders } from "@/lib/placeholders";
import { cn } from "@/lib/utils";

/**
 * The engineer behind the work: portrait, name, biography and working principles. The section
 * always shows. Until the name, biography and portrait are supplied, their places are marked while
 * running the site locally, and visitors see the approach and principles without a gap.
 */
export function MeetTheEngineer() {
  const { founder, philosophy } = about;
  const portrait = siteImages.founder ?? homeImage("engineerPortrait");
  const hasFrame = portrait !== null || showPlaceholders;

  return (
    <Section
      id="engineer"
      labelledBy="engineer-heading"
      className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-16"
    >
      {hasFrame && (
        <MediaFrame
          image={portrait}
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="reveal aspect-[4/5] max-h-[42rem] w-full lg:col-span-5"
          fallback={
            <div className="flex size-full items-end p-5 sm:p-6">
              <PlaceholderNote className="bg-background">
                Portrait of the engineer, 1200 × 1500, saved as
                public/images/home/lifesound-engineer-portrait.webp.
              </PlaceholderNote>
            </div>
          }
        />
      )}

      <div
        className={cn(
          "reveal grid gap-10",
          hasFrame ? "content-center lg:col-span-7" : "lg:col-span-12 lg:grid-cols-2 lg:gap-x-16",
        )}
      >
        <div>
          <h2 id="engineer-heading" className="text-h2">
            Meet the Engineer
          </h2>
          {founder && (
            <p className="mt-5">
              <span className="block text-h4">{founder.name}</span>
              <span className="text-muted-foreground">{founder.role}</span>
            </p>
          )}
          <div className="mt-5 grid max-w-[36rem] gap-4 text-lead text-muted-foreground">
            {founder ? (
              founder.biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
            ) : (
              <p>{philosophy.statement}</p>
            )}
          </div>
          {!founder && showPlaceholders && (
            <PlaceholderNote className="mt-6 max-w-[36rem]">
              The engineer&apos;s name, role and short biography. Add them as founder in
              data/about.ts.
            </PlaceholderNote>
          )}
        </div>

        <ul className="grid gap-x-8 sm:grid-cols-2">
          {philosophy.principles.map(({ title, text }) => (
            <li key={title} className="border-t py-5">
              <h3 className="text-h4">{title}</h3>
              <p className="mt-2 text-[0.9375rem] text-pretty text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
