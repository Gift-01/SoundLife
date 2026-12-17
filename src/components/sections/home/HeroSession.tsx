"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Waveform } from "@/components/portfolio/Waveform";
import { Button } from "@/components/ui/button";
import { waveforms } from "@/data/waveforms";
import { claimPlayback } from "@/lib/audio";

const tracks = [
  { name: "Lead", peaks: waveforms.lead },
  { name: "Keys", peaks: waveforms.keys },
  { name: "Bass", peaks: waveforms.bass },
  { name: "Drums", peaks: waveforms.drums },
];

/** Where the playhead rests before anything is played. */
const IDLE_POSITION = "36%";

/** A multitrack session of the sample mix. The playhead follows the real audio. */
export function HeroSession() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const tracksRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    return () => audio?.pause();
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    let frame = requestAnimationFrame(function update() {
      const audio = audioRef.current;
      if (audio?.duration) {
        const position = `${(audio.currentTime / audio.duration) * 100}%`;
        tracksRef.current?.style.setProperty("--position", position);
      }
      frame = requestAnimationFrame(update);
    });
    return () => cancelAnimationFrame(frame);
  }, [isPlaying]);

  function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play().catch(() => setIsPlaying(false));
    else audio.pause();
  }

  return (
    <div className="border-t bg-background/60">
      <audio
        ref={audioRef}
        src="/audio/sample-mix.wav"
        preload="none"
        loop
        onPlay={(event) => {
          claimPlayback(event.currentTarget);
          setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
      />
      <Container className="flex items-center gap-4 py-4">
        <Button
          onClick={togglePlayback}
          aria-label={isPlaying ? "Pause sample session" : "Play sample session"}
          className="size-12 rounded-full"
        >
          {isPlaying ? (
            <Pause aria-hidden="true" className="size-5 fill-current" />
          ) : (
            <Play aria-hidden="true" className="size-5 translate-x-px fill-current" />
          )}
        </Button>
        <p>
          <span className="font-semibold">Hear four tracks become one mix.</span>{" "}
          <span className="text-muted-foreground">A sample made for this website.</span>
        </p>
      </Container>
      <Container className="pb-10">
        <div className="grid grid-cols-[3.5rem_1fr] sm:grid-cols-[6rem_1fr]">
          <div aria-hidden="true" className="text-sm text-muted-foreground">
            {tracks.map(({ name }) => (
              <div key={name} className="flex h-14 items-center border-t sm:h-18">
                {name}
              </div>
            ))}
          </div>
          <div
            ref={tracksRef}
            className="relative"
            style={{ "--position": IDLE_POSITION } as React.CSSProperties}
          >
            {tracks.map(({ name, peaks }) => (
              <div key={name} className="relative h-14 border-t sm:h-18">
                <Waveform
                  peaks={peaks}
                  className="absolute inset-y-2 h-[calc(100%-1rem)] w-full text-foreground/25"
                />
                <Waveform
                  peaks={peaks}
                  className="absolute inset-y-2 h-[calc(100%-1rem)] w-full text-primary [clip-path:inset(0_calc(100%-var(--position))_0_0)]"
                />
              </div>
            ))}
            <div className="absolute inset-y-0 left-(--position) w-0.5 bg-foreground" />
          </div>
        </div>
      </Container>
    </div>
  );
}
