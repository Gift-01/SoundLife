import Image from "next/image";

import { MultitrackVisualiser } from "@/components/audio/MultitrackVisualiser";
import { Container } from "@/components/layout/Container";
import { siteImages } from "@/data/site";
import { homeImage } from "@/lib/home-images";

const heroButton =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-[0.9375rem] font-semibold transition-colors duration-300";

/**
 * Full-height and dark, with the header floating over it. The studio image (siteImages.hero in
 * data/site.ts, or public/images/home/lifesound-hero-studio.webp) fills the background once it is
 * supplied, with a slow looping push-in and a drifting warm light; until then, soft moving light
 * sits behind the session visualiser. Either way the multitrack player stays, because it is the
 * one part of the hero that plays real audio.
 */
export function Hero() {
  const photo = siteImages.hero ?? homeImage("hero");

  return (
    <section
      aria-labelledby="hero-heading"
      className="surface-charcoal relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#1b1c18]"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {photo ? (
          <>
            <Image
              src={photo.src}
              alt=""
              fill
              preload
              loading="eager"
              sizes="100vw"
              className="slow-zoom object-cover"
            />
            <div className="light-drift absolute -top-1/4 right-0 size-[60vmax] rounded-full bg-[radial-gradient(closest-side,rgb(183_123_89/0.3),transparent)] mix-blend-screen" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1b1c18]/90 via-[#1b1c18]/65 to-[#1b1c18]/30" />
          </>
        ) : (
          <>
            <div className="light-drift absolute -top-1/4 -left-1/4 size-[70vmax] rounded-full bg-[radial-gradient(closest-side,rgb(183_123_89/0.22),transparent)]" />
            <div className="light-drift absolute -right-1/4 -bottom-1/3 size-[60vmax] rounded-full bg-[radial-gradient(closest-side,rgb(246_245_241/0.07),transparent)] [animation-delay:-9s]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(246_245_241/0.04)_1px,transparent_1px)] bg-[size:72px_100%] [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
          </>
        )}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#1b1c18]/80 to-transparent" />
      </div>

      <Container className="grid gap-12 pt-32 pb-20 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:pt-36 lg:pb-24">
        <div>
          <p className="enter inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-label text-[#e8d2c4] backdrop-blur-sm">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-copper" />
            Audio production<span className="max-sm:hidden"> &amp; sound engineering</span>
          </p>
          <h1
            id="hero-heading"
            className="enter mt-7 text-hero text-balance [animation-delay:80ms] lg:text-[clamp(3.25rem,5vw,4.75rem)]"
          >
            Sound that moves.
            <br />
            Engineering that delivers.
          </h1>
          <p className="enter mt-6 max-w-[34rem] text-lead text-pretty text-muted-foreground [animation-delay:160ms]">
            Mixing and mastering, live sound, live multitrack recording and audio system
            installation, for artists, churches, event organisers, production companies and
            organisations.
          </p>
          <div className="enter mt-10 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
            <a
              href="#start-project"
              className={`${heroButton} bg-[#f6f5f1] text-[#252722] hover:bg-copper hover:text-white`}
            >
              Start a project
            </a>
            <a
              href="#work"
              className={`${heroButton} border border-white/30 text-[#f6f5f1] hover:border-white hover:bg-white/10`}
            >
              Explore services &amp; samples
            </a>
          </div>
        </div>

        <div className="enter surface-light overflow-hidden rounded-2xl shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)] ring-1 ring-white/10 [animation-delay:320ms]">
          <MultitrackVisualiser className="min-h-[400px] sm:min-h-[440px]" />
        </div>
      </Container>
    </section>
  );
}
