import Image from "next/image";

import { ButtonLink } from "@/components/layout/ButtonLink";
import { Container } from "@/components/layout/Container";
import { HeroSession } from "@/components/sections/home/HeroSession";
import { siteImages } from "@/data/site";
import { cn } from "@/lib/utils";

/** The photograph sits beside the headline. Without one, the sample session carries the hero. */
export function Hero() {
  const image = siteImages.hero;

  return (
    <section>
      <Container
        className={cn(
          "py-20 sm:py-28",
          image && "grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20",
        )}
      >
        <div>
          <h1 className="text-display text-[clamp(2.375rem,5vw,4rem)]">
            <span className="block">Sound that moves.</span>
            <span className="block">Engineering that delivers.</span>
          </h1>
          <p className="mt-7 max-w-lg text-lg text-pretty text-muted-foreground">
            We mix and master records, run live sound, capture multitrack sessions and design audio
            systems for artists, churches, events and organisations.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/booking">Book a Service</ButtonLink>
            <ButtonLink href="/portfolio" variant="outline">
              Explore Our Works
            </ButtonLink>
          </div>
        </div>
        {image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted lg:aspect-square">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </Container>
      <HeroSession />
    </section>
  );
}
