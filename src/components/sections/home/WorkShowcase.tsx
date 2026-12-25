import Image from "next/image";
import { ABPlayer } from "@/components/audio/ABPlayer";
import { Container } from "@/components/layout/Container";
import { ServiceSampleTile } from "@/components/sections/home/ServiceSampleTile";
import { ServiceVisual } from "@/components/sections/ServiceVisual";
import { SAMPLE_DURATION_SECONDS, waveforms } from "@/data/waveforms";
import { services } from "@/data/services";
import { homeImage, serviceImageKeys } from "@/lib/home-images";



const serviceSamples: Record<string, string> = {
  "mixing-mastering": "/audio/sample-master.wav",
  "live-sound": "/audio/sample-live-sound.wav",
  "live-recording": "/audio/sample-live-recording.wav",
};

export function WorkShowcase() {
  const atmosphere = homeImage("studioAtmosphere");

  return (
    <section id="work" aria-labelledby="work-heading" className="section-y">
      <Container>
        <div className="reveal mx-auto max-w-[40rem] text-center">
          <h2 id="work-heading" className="text-h2">
            Our Work
          </h2>
        
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:grid-rows-2 lg:gap-5">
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
            <ServiceSampleTile key={service.id} title={service.title} src={serviceSamples[service.id]}>
              <ServiceVisual
                service={{ ...service, image: service.image ?? homeImage(serviceImageKeys[service.id]) }}
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                className="absolute inset-0 -z-10 aspect-auto rounded-none transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="mt-auto w-full bg-gradient-to-t from-[#1b1c18]/95 via-[#1b1c18]/75 to-transparent p-5 pt-16 pr-20 text-[#f6f5f1]">
                <h3 className="text-h4 text-balance">{service.title}</h3>
                <p className="grid grid-rows-[1fr] text-[0.9375rem] text-pretty text-[#d6d3cb] transition-[grid-template-rows,opacity] duration-500 [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-hover:opacity-100">
                  <span className="overflow-hidden">
                    <span className="block pt-2">{service.summary}</span>
                  </span>
                </p>
              </div>
            </ServiceSampleTile>
          ))}
        </div>
      </Container>
    </section>
  );
}
