import { ABPlayer } from "@/components/audio/ABPlayer";
import { SAMPLE_DURATION_SECONDS, waveforms } from "@/data/waveforms";

/**
 * Switches between the mix and the master of one demonstration track while it plays. The audio
 * was generated for the website and is not client work, so it is labelled as a demonstration.
 * Replace it with genuine before-and-after material once a client agrees.
 */
export function MixMasterComparison() {
  return (
    <div id="compare-mix-master" className="mt-12 border-t pt-10">
      <h3 className="text-h4">Hear the difference</h3>
      <p className="mt-2 max-w-[34rem] text-pretty text-muted-foreground">
        Switch between the mix and the master while it plays. Same moment, same song, a different
        finish. Listen for the low end and the overall loudness.
      </p>
      <div className="mt-6">
        <ABPlayer
          title="Demonstration track"
          durationSeconds={SAMPLE_DURATION_SECONDS}
          notice="Demonstration audio created for this website, not client work"
          versions={[
            { id: "mix", label: "Mix", src: "/audio/sample-mix.wav", peaks: waveforms.sampleMix },
            { id: "master", label: "Master", src: "/audio/sample-master.wav", peaks: waveforms.sampleMaster },
          ]}
        />
      </div>
    </div>
  );
}
