import { ImageIcon } from "lucide-react";
import Link from "next/link";

import { CompactPlayer } from "@/components/audio/CompactPlayer";
import { MediaFrame } from "@/components/layout/MediaFrame";
import { PlaceholderNote } from "@/components/layout/PlaceholderNote";
import { Section, SectionHeading } from "@/components/layout/Section";
import { TextLink } from "@/components/layout/TextLink";
import { Waveform } from "@/components/portfolio/Waveform";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/portfolio";
import { hasGenuine, showPlaceholders, visibleItems } from "@/lib/placeholders";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/content";

const MAX_FEATURED = 6;

function HomeProjectCard({ project }: { project: Project }) {
  const { id, title, artist, artwork, audio, category, description, isPlaceholder } = project;

  return (
    <article
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-lg border bg-card",
        isPlaceholder ? "border-dashed border-foreground/40" : "border-grey",
      )}
    >
      <MediaFrame
        image={artwork}
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        className="aspect-[4/3] rounded-none"
        fallback={
          isPlaceholder || !audio ? (
            <div className="flex size-full flex-col items-center justify-center gap-3 text-muted-foreground [background-image:repeating-linear-gradient(135deg,transparent_0_14px,rgb(37_39_34/4%)_14px_15px)]">
              <ImageIcon aria-hidden="true" strokeWidth={1.5} className="size-7" />
              <span className="text-sm">Project photograph</span>
            </div>
          ) : (
            // A genuine project without a photograph shows the waveform of its own audio.
            <Waveform
              peaks={project.waveform}
              className="absolute inset-x-6 top-1/2 h-2/5 w-[calc(100%-3rem)] -translate-y-1/2 text-foreground/70"
            />
          )
        }
      />
      <div className="flex flex-1 flex-col p-5 lg:p-6">
        {isPlaceholder && (
          <Badge
            variant="outline"
            className="mb-3 h-auto rounded-xs border-dashed border-foreground/50 px-2.5 py-1 text-sm text-foreground"
          >
            Placeholder, not a real project
          </Badge>
        )}
        <p className="text-label text-muted-foreground">{category}</p>
        <h3 className="mt-2 text-h3">
          <Link href={`/portfolio#${id}`} className="hover:underline hover:decoration-copper hover:underline-offset-4">
            {title}
          </Link>
        </h3>
        <p className="mt-1 text-[0.9375rem] text-muted-foreground">{artist}</p>
        <p className="mt-3 line-clamp-3 text-pretty">{description}</p>
        {/* The sample audio is not client work, so it never plays on a placeholder project. */}
        {audio && !isPlaceholder && (
          <div className="mt-auto pt-6">
            <CompactPlayer
              title={title}
              src={audio.src}
              peaks={project.waveform}
              durationSeconds={audio.durationSeconds}
            />
          </div>
        )}
      </div>
    </article>
  );
}

/** Appears once three genuine projects are featured. Placeholders show only during development. */
export function FeaturedProjects() {
  const featured = projects.filter((project) => project.featured);
  if (!hasGenuine(featured, 3) && !showPlaceholders) return null;

  const items = visibleItems(featured)
    .toSorted((a, b) => Number(a.isPlaceholder) - Number(b.isPlaceholder))
    .slice(0, MAX_FEATURED);

  return (
    <Section labelledBy="projects-heading" divider={false}>
      <SectionHeading
        id="projects-heading"
        title="The Work Speaks for Itself."
        action={<TextLink href="/portfolio" className="hidden md:inline-flex">View all work</TextLink>}
      />
      {items.some((item) => item.isPlaceholder) && (
        <PlaceholderNote className="mt-8 max-w-[44rem]">
          These cards show the layout only. They are not Lifesound projects, play no audio and are
          hidden from the live site. Replace them in data/portfolio.ts.
        </PlaceholderNote>
      )}
      <ul className="mt-10 grid gap-4 md:grid-cols-2 md:gap-6 lg:mt-14 lg:grid-cols-3 lg:gap-8">
        {items.map((project, index) => (
          <li
            key={project.id}
            className={cn("reveal", index === 2 && items.length === 3 && "md:col-span-2 lg:col-span-1")}
          >
            <HomeProjectCard project={project} />
          </li>
        ))}
      </ul>
      <TextLink href="/portfolio" className="mt-6 md:hidden">
        View all work
      </TextLink>
    </Section>
  );
}
