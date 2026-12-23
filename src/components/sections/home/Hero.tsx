import { ButtonLink } from "@/components/layout/ButtonLink";
import { Container } from "@/components/layout/Container";
import { MediaFrame } from "@/components/layout/MediaFrame";
import { Waveform } from "@/components/portfolio/Waveform";
import { ServiceIndicators } from "@/components/sections/home/ServiceIndicators";
import { MultitrackVisualiser } from "@/components/audio/MultitrackVisualiser";
import { primaryAction, siteImages } from "@/data/site";
import { waveforms } from "@/data/waveforms";

/** Shown over the photograph once one is supplied, so the waveform stays part of the hero. */
function PhotoCaption() {
  return (
    <a
      href="#showcase-heading"
      className="absolute inset-x-4 bottom-4 flex items-center gap-4 rounded-md bg-card/95 p-4 backdrop-blur-sm sm:inset-x-6 sm:bottom-6"
    >
      <Waveform peaks={waveforms.sampleMix} className="h-8 min-w-0 flex-1 text-foreground" />
      <span className="shrink-0 text-sm font-medium underline decoration-copper underline-offset-4">
        Hear the difference
      </span>
    </a>
  );
}

/**
 * Two balanced columns: the message and actions, and a media frame that holds the studio
 * photograph (siteImages.hero in data/site.ts) or, until there is one, the session drawing.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading">
      <Container className="grid gap-10 pt-10 pb-18 md:pt-14 lg:grid-cols-2 lg:gap-x-12 lg:pt-18 lg:pb-24 xl:gap-x-16">
        <div className="flex flex-col lg:py-4">
          <h1 id="hero-heading" className="enter text-hero">
            <span className="block">Sound that moves.</span>
            <span className="block">Engineering that delivers.</span>
          </h1>
          <div className="enter mt-6 max-w-[36rem] [animation-delay:80ms]">
            <p className="text-lead">
              Professional audio production and sound engineering for artists, churches, event
              organisers and organisations.
            </p>
            <p className="mt-3 text-pretty text-muted-foreground">
              From studio production to live sound and complete audio installations, we bring
              clarity, precision and expertise to every project.
            </p>
          </div>
          <div className="enter mt-9 flex flex-col gap-3 [animation-delay:160ms] sm:flex-row">
            <ButtonLink href={primaryAction.href}>{primaryAction.label}</ButtonLink>
            <ButtonLink href="/portfolio" variant="outline">
              Explore Our Work
            </ButtonLink>
          </div>
          <ServiceIndicators className="mt-12 hidden lg:mt-auto lg:block lg:pt-12" />
        </div>
        <MediaFrame
          image={siteImages.hero}
          isPriority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="min-h-[420px] sm:min-h-[440px] md:aspect-[16/10] md:min-h-0 lg:aspect-auto lg:min-h-[560px]"
          fallback={<MultitrackVisualiser />}
          overlay={<PhotoCaption />}
        />
        <ServiceIndicators className="lg:hidden" />
      </Container>
    </section>
  );
}
