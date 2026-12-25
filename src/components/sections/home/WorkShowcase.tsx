import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ABPlayer } from "@/components/audio/ABPlayer";
import { Container } from "@/components/layout/Container";
import { ServiceVisual } from "@/components/sections/ServiceVisual";
import { SAMPLE_DURATION_SECONDS, waveforms } from "@/data/waveforms";
import { services } from "@/data/services";
import { homeImage, serviceImageKeys } from "@/lib/home-images";

/**
 * Laid out like a portfolio grid: one large tile and four smaller ones. There is no client work
 * to show yet, so the large tile holds the demonstration track (labelled as such) and the small
 * tiles are the four services, each with its drawing and genuine description. Swap the tiles for
 * project tiles once real projects are approved for the website.
 */
export function WorkShowcase() {
  const atmosphere = homeImage("studioAtmosphere");

  return (
    <section id="work" aria-labelledby="work-heading" className="section-y">
      <Container>
        <div className="reveal mx-auto max-w-[40rem] text-center">
          <h2 id="work-heading" className="text-h2">
            From a single vocal to a full room.
          </h2>
          <p className="mt-4 text-lead text-pretty text-muted-foreground">
            Play the demonstration track, then see what each service covers.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:grid-rows-2 lg:gap-5">
          <div className="reveal-image surface-charcoal relative isolate flex flex-col justify-between gap-8 overflow-hidden rounded-2xl p-6 sm:p-8 md:col-span-2 lg:row-span-2 lg:p-10">
            {atmosphere && (
              <>
                <Image
                  src={atmosphere.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="slow-zoom -z-10 object-cover opacity-45"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-gradient-to-b from-[#252722]/70 via-[#252722]/40 to-[#252722]/85"
                />
              </>
            )}
            <div>
              <p className="text-label text-[#e8d2c4]">Listen</p>
              <h3 className="mt-3 text-h3 text-balance">Hear the difference mastering makes.</h3>
              <p className="mt-3 max-w-[30rem] text-pretty text-muted-foreground">
                Switch between the mix and the master while it plays. Same song, same moment, a
                different finish.
              </p>
            </div>
            <div className="surface-light overflow-hidden rounded-xl">
              <ABPlayer
                title="Demonstration track"
                durationSeconds={SAMPLE_DURATION_SECONDS}
                notice="Demonstration audio created for this website, not client work"
                versions={[
                  { id: "mix", label: "Mix", src: "/audio/sample-mix.wav", peaks: waveforms.sampleMix },
                  {
                    id: "master",
                    label: "Master",
                    src: "/audio/sample-master.wav",
                    peaks: waveforms.sampleMaster,
                  },
                ]}
              />
            </div>
          </div>

          {services.map((service) => (
            <Link
              key={service.id}
              href={`/services#${service.id}`}
              className="reveal-image group relative isolate flex min-h-[260px] overflow-hidden rounded-2xl bg-muted focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none"
            >
              <ServiceVisual
                service={{ ...service, image: service.image ?? homeImage(serviceImageKeys[service.id]) }}
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                className="absolute inset-0 -z-10 aspect-auto rounded-none transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="mt-auto w-full bg-gradient-to-t from-[#1b1c18]/95 via-[#1b1c18]/75 to-transparent p-5 pt-16 text-[#f6f5f1]">
                <div className="flex items-end justify-between gap-3">
                  <h3 className="text-h4 text-balance">{service.title}</h3>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
                <p className="grid grid-rows-[1fr] text-[0.9375rem] text-pretty text-[#d6d3cb] transition-[grid-template-rows,opacity] duration-500 [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:grid-rows-[1fr] [@media(hover:hover)]:group-focus-visible:opacity-100">
                  <span className="overflow-hidden">
                    <span className="block pt-2">{service.summary}</span>
                  </span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
