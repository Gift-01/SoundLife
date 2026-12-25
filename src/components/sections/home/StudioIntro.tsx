import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { TextLink } from "@/components/layout/TextLink";
import { about } from "@/data/about";
import { siteImages } from "@/data/site";
import { homeImage } from "@/lib/home-images";

/**
 * "Meet the engineer" once the founder's details are in data/about.ts; until then, an
 * introduction to the studio and the principles behind the work, with nothing invented. The
 * portrait (siteImages.founder) or studio photograph (siteImages.about) sits on the left once
 * supplied; without one the section is text only, rather than an empty frame.
 */
export function StudioIntro() {
  const { founder, introduction, philosophy } = about;
  // A generated studio image is fine beside the studio introduction, never as the founder's portrait.
  const photo = founder
    ? (siteImages.founder ?? siteImages.about)
    : (siteImages.about ?? homeImage("productionProcess"));

  return (
    <section id="studio" aria-labelledby="studio-heading" className="section-y">
      <Container
        className={
          photo
            ? "grid items-center gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20"
            : "grid gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20"
        }
      >
        {photo && (
          <div className="relative mx-auto w-full max-w-[30rem] lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 h-[85%] w-[85%] rounded-2xl bg-copper/15"
            />
            <div className="reveal-image relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        )}

        <div className="reveal">
          <p className="text-label text-muted-foreground">
            {founder ? "Meet the engineer" : "Inside Lifesound"}
          </p>
          <h2 id="studio-heading" className="mt-4 text-h2 text-balance">
            {founder ? founder.name : "Creative ears, technical discipline."}
          </h2>
          {founder && <p className="mt-2 font-medium text-copper">{founder.role}</p>}
          <div className="mt-6 grid max-w-[36rem] gap-4 text-lead text-pretty text-muted-foreground">
            {founder ? (
              founder.biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
            ) : (
              <p>{introduction}</p>
            )}
          </div>
          <TextLink href="/services" className="mt-8">
            Explore the services
          </TextLink>
        </div>

        {!photo && (
          <ol className="reveal grid gap-px self-start overflow-hidden rounded-2xl border bg-border sm:grid-cols-2">
            {philosophy.principles.map(({ title, text }, index) => (
              <li key={title} className="bg-card p-6 lg:p-7">
                <span className="font-heading text-sm font-bold text-copper tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-h4">{title}</h3>
                <p className="mt-2 text-[0.9375rem] text-pretty text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        )}
      </Container>
    </section>
  );
}
