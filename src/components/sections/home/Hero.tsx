import Image from "next/image";

import { ButtonLink } from "@/components/layout/ButtonLink";
import { Container } from "@/components/layout/Container";
import { HeroSession } from "@/components/sections/home/HeroSession";
import { siteImages } from "@/data/site";

export function Hero() {
  return (
    <section className="dark relative isolate overflow-hidden bg-background text-foreground">
      {siteImages.hero && (
        <>
          <Image
            src={siteImages.hero.src}
            alt={siteImages.hero.alt}
            fill
            preload
            sizes="100vw"
            className="-z-20 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-background/75" />
        </>
      )}
      <Container className="pt-14 pb-12 sm:pt-20">
        <h1 className="text-display text-[clamp(2.1rem,7.1vw,6.25rem)] uppercase">
          <span className="block">Sound that moves.</span>
          <span className="mt-2 block text-primary">Engineering that delivers.</span>
        </h1>
        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-xl text-lg text-pretty text-muted-foreground sm:text-xl">
            We mix and master records, run live sound, capture multitrack sessions and design audio
            systems for artists, churches, events and organisations.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/booking">Book a Service</ButtonLink>
            <ButtonLink href="/portfolio" variant="outline">
              Explore Our Works
            </ButtonLink>
          </div>
        </div>
      </Container>
      <HeroSession />
    </section>
  );
}
