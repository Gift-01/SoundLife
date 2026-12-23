import Image from "next/image";
import { ExternalLink } from "lucide-react";

import { AudioPlayer } from "@/components/portfolio/AudioPlayer";
import { ProjectVideo } from "@/components/portfolio/ProjectVideo";
import { Waveform } from "@/components/portfolio/Waveform";
import type { Project } from "@/types/content";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

type ProjectCardProps = { project: Project; showDetails?: boolean };

export function ProjectCard({ project, showDetails = false }: ProjectCardProps) {
  const { title, artist, artwork, audio, category, links, youtubeId } = project;

  return (
    <article id={project.id} className="flex h-full flex-col overflow-hidden rounded-lg border bg-card text-card-foreground">
      <div className="relative aspect-[4/3] bg-muted">
        {artwork ? (
          <Image
            src={artwork.src}
            alt={artwork.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <Waveform
            peaks={project.waveform}
            className="absolute inset-x-6 top-1/2 h-2/5 w-[calc(100%-3rem)] -translate-y-1/2 text-foreground"
          />
        )}
        {project.isPlaceholder && (
          <span className="absolute top-4 left-4 rounded-md bg-foreground px-2 py-1 text-xs font-semibold text-background">
            Placeholder
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-muted-foreground">{category}</p>
        <h3 className="mt-1 text-xl font-semibold">{title}</h3>
        <p className="text-muted-foreground">{artist}</p>
        <p className="mt-3 text-pretty">{project.description}</p>
        {showDetails && (
          <dl className="mt-4 grid gap-1 text-sm">
            {project.credits.map(({ role, name }) => (
              <div key={`${role}-${name}`} className="flex gap-2">
                <dt className="text-muted-foreground">{role}:</dt>
                <dd>{name}</dd>
              </div>
            ))}
            {project.date && (
              <div className="flex gap-2">
                <dt className="text-muted-foreground">Date:</dt>
                <dd>{dateFormat.format(new Date(project.date))}</dd>
              </div>
            )}
          </dl>
        )}
        {showDetails && links.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-x-6">
            {links.map(({ label, url }) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4"
                >
                  {label}
                  <ExternalLink aria-hidden="true" className="size-4" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
        {showDetails && youtubeId && <ProjectVideo youtubeId={youtubeId} title={title} />}
        {audio && (
          <div className="mt-auto pt-6">
            <AudioPlayer src={audio.src} title={title} durationSeconds={audio.durationSeconds} />
          </div>
        )}
      </div>
    </article>
  );
}
