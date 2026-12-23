import { ABPlayer } from "@/components/audio/ABPlayer";
import { CompactPlayer } from "@/components/audio/CompactPlayer";
import { Section, SectionHeading } from "@/components/layout/Section";
import { SAMPLE_DURATION_SECONDS, waveforms } from "@/data/waveforms";

/**
 * All of this audio was generated for the website and is not client work, so it is labelled as a
 * demonstration. Replace it with genuine before-and-after material once a client agrees.
 */
const DEMO_NOTICE = "Demonstration audio created for this website, not client work";

const moreSamples = [
  { title: "Live recording sample", src: "/audio/sample-live-recording.wav", peaks: waveforms.sampleLiveRecording },
  { title: "Live sound sample", src: "/audio/sample-live-sound.wav", peaks: waveforms.sampleLiveSound },
];

export function AudioShowcase() {
  return (
    <Section id="showcase" tone="stone" labelledBy="showcase-heading">
      <div>
        <SectionHeading id="showcase-heading" title="Hear the Difference." layout="split">
          Switch between the mix and the master while it plays. Same moment, same song, a different
          finish. Listen for the low end and the overall loudness.
        </SectionHeading>
      </div>
      <div className="reveal mt-10 lg:mt-14">
        <ABPlayer
          title="Demonstration track"
          durationSeconds={SAMPLE_DURATION_SECONDS}
          notice={DEMO_NOTICE}
          versions={[
            { id: "mix", label: "Mix", src: "/audio/sample-mix.wav", peaks: waveforms.sampleMix },
            { id: "master", label: "Master", src: "/audio/sample-master.wav", peaks: waveforms.sampleMaster },
          ]}
        />
      </div>
      <div>
        <h3 className="mt-12 text-label text-muted-foreground">More samples</h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-2 md:gap-6">
          {moreSamples.map((sample) => (
            <li key={sample.src} className="rounded-lg bg-card p-5">
              <p className="mb-3 font-medium">{sample.title}</p>
              <CompactPlayer {...sample} durationSeconds={SAMPLE_DURATION_SECONDS} />
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[0.9375rem] text-muted-foreground">{DEMO_NOTICE}.</p>
      </div>
    </Section>
  );
}
