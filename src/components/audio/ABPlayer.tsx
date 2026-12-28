"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Repeat } from "lucide-react";

import { PlayButton } from "@/components/audio/PlayButton";
import { useAudioPosition } from "@/components/audio/useAudioPosition";
import { PlayedWaveform, WaveformScrubber } from "@/components/audio/WaveformScrubber";
import { Badge } from "@/components/ui/badge";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { claimPlayback } from "@/lib/audio";
import { formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";

export type ABVersion = { id: string; label: string; src: string; peaks: number[] };

type ABPlayerProps = {
  title: string;
  versions: [ABVersion, ABVersion];
  durationSeconds: number;
  /** Shown as a visible label, such as "Demonstration audio created for this website". */
  notice?: string;
};

/**
 * Plays one of two versions of the same piece and switches between them at the same moment, so
 * the difference can be heard directly. Nothing is downloaded until play is pressed.
 */
export function ABPlayer({ title, versions, durationSeconds, notice }: ABPlayerProps) {
  const audioRefs = useRef<(HTMLAudioElement | null)[]>([null, null]);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [duration, setDuration] = useState(durationSeconds);

  const getActive = useCallback(() => audioRefs.current[activeIndexRef.current], []);
  const [position, setPosition] = useAudioPosition(getActive, isPlaying);
  const active = versions[activeIndex];

  // Next.js keeps recent pages mounted but hidden, so stop the sound when this one is left.
  useEffect(() => {
    const audios = audioRefs.current;
    return () => audios.forEach((audio) => audio?.pause());
  }, []);

  async function play(audio: HTMLAudioElement) {
    // The first press also fetches the other version, so switching is instant afterwards.
    audio.preload = "auto";
    audioRefs.current.forEach((other) => {
      if (other && other !== audio && other.preload === "none") {
        other.preload = "auto";
        other.load();
      }
    });
    try {
      await audio.play();
      setHasError(false);
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setHasError(true);
    }
  }

  function toggle() {
    const audio = getActive();
    if (!audio) return;
    if (audio.paused) void play(audio);
    else audio.pause();
  }

  function seek(seconds: number) {
    const audio = getActive();
    if (audio) audio.currentTime = seconds;
    setPosition(seconds);
  }

  function select(index: number) {
    if (index === activeIndexRef.current) return;
    const from = getActive();
    const to = audioRefs.current[index];
    activeIndexRef.current = index;
    setActiveIndex(index);
    if (!from || !to) return;
    to.currentTime = from.currentTime;
    if (!from.paused) {
      from.pause();
      void play(to);
    }
  }

  const audioEvents = (index: number) => ({
    onPlay: (event: React.SyntheticEvent<HTMLAudioElement>) => {
      claimPlayback(event.currentTarget);
      if (index === activeIndexRef.current) setIsPlaying(true);
    },
    onPause: () => {
      if (index === activeIndexRef.current) setIsPlaying(false);
    },
    onWaiting: () => index === activeIndexRef.current && setIsLoading(true),
    onPlaying: () => setIsLoading(false),
    onLoadedMetadata: (event: React.SyntheticEvent<HTMLAudioElement>) =>
      setDuration(event.currentTarget.duration),
  });

  return (
    <div role="group" aria-label={`Audio comparison: ${title}`} className="rounded-2xl bg-card p-5 sm:p-8">
      {versions.map((version, index) => (
        <audio
          key={version.id}
          ref={(element) => {
            audioRefs.current[index] = element;
          }}
          src={version.src}
          preload="none"
          loop
          {...audioEvents(index)}
        />
      ))}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-h4">{title}</p>
          {notice && (
            <Badge variant="outline" className="mt-2 h-auto rounded-lg border-dashed border-foreground/40 px-2.5 py-1 text-sm whitespace-normal text-foreground">
              {notice}
            </Badge>
          )}
        </div>
        <ToggleGroup
          aria-label="Version"
          value={[active.id]}
          onValueChange={(value) => {
            const index = versions.findIndex(({ id }) => id === value[0]);
            if (index >= 0) select(index);
          }}
          spacing={0}
          variant="outline"
          className="w-full rounded-lg sm:w-auto"
        >
          {versions.map((version) => (
            <ToggleGroupItem
              key={version.id}
              value={version.id}
              className="h-11 flex-1 rounded-lg px-6 text-[0.9375rem] data-[pressed]:bg-foreground data-[pressed]:text-background sm:flex-none group-data-horizontal/toggle-group:data-[spacing=0]:first:rounded-l-lg group-data-horizontal/toggle-group:data-[spacing=0]:last:rounded-r-lg"
            >
              {version.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <WaveformScrubber
        label={`Playback position, ${title}`}
        currentTime={position}
        duration={duration}
        onSeek={seek}
        onToggle={toggle}
        className="mt-8 h-24 sm:h-40"
      >
        {versions.map((version, index) => (
          <PlayedWaveform
            key={version.id}
            peaks={version.peaks}
            className={cn(
              "transition-opacity duration-200",
              index === activeIndex ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </WaveformScrubber>

      <div className="mt-6 flex items-center gap-4">
        <PlayButton
          isPlaying={isPlaying}
          isLoading={isLoading}
          label={`${title}, ${active.label.toLowerCase()} version`}
          onClick={toggle}
        />
        <p className="text-[0.9375rem] text-muted-foreground tabular-nums">
          {formatTime(position)} / {formatTime(duration)}
        </p>
        <p className="ml-auto flex items-center gap-2 text-[0.9375rem] text-muted-foreground">
          <Repeat aria-hidden="true" className="size-4" />
          Loops
        </p>
      </div>

      <p aria-live="polite" className="sr-only">
        {isPlaying ? `Now playing: ${active.label}` : `${active.label} selected`}
      </p>
      {hasError && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          This audio could not be played. Try again in a moment.
        </p>
      )}
    </div>
  );
}
