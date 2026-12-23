"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Pause, Play, Volume2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { claimPlayback } from "@/lib/audio";
import { formatTime } from "@/lib/format";

type AudioPlayerProps = { src: string; title: string; durationSeconds: number };

const firstValue = (value: number | readonly number[]) =>
  typeof value === "number" ? value : value[0];

export function AudioPlayer({ src, title, durationSeconds }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const id = useId();
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(durationSeconds);
  const [volume, setVolume] = useState(80);

  // Next.js keeps recent pages mounted but hidden, so stop the sound when this one is left.
  useEffect(() => {
    const audio = audioRef.current;
    return () => audio?.pause();
  }, []);

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) return audio.pause();

    audio.volume = volume / 100;
    try {
      await audio.play();
      setHasError(false);
    } catch (error) {
      // Pausing before playback begins also rejects, and that is not a failure.
      if (!(error instanceof DOMException && error.name === "AbortError")) setHasError(true);
    }
  }

  function seek(seconds: number) {
    if (audioRef.current) audioRef.current.currentTime = seconds;
    setCurrentTime(seconds);
  }

  function changeVolume(level: number) {
    if (audioRef.current) audioRef.current.volume = level / 100;
    setVolume(level);
  }

  return (
    <div role="group" aria-label={`Audio preview: ${title}`}>
      {/* Nothing is downloaded until the visitor presses play. */}
      <audio
        ref={audioRef}
        src={src}
        preload="none"
        onPlay={(event) => {
          claimPlayback(event.currentTarget);
          setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onEnded={() => seek(0)}
      />
      <div className="flex items-center gap-4">
        <Button
          onClick={togglePlayback}
          aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
          className="size-11 rounded-full"
        >
          {isPlaying ? (
            <Pause aria-hidden="true" className="fill-current" />
          ) : (
            <Play aria-hidden="true" className="translate-x-px fill-current" />
          )}
        </Button>
        <div className="min-w-0 flex-1">
          <span id={`${id}-progress`} className="sr-only">
            Playback position
          </span>
          <Slider
            aria-labelledby={`${id}-progress`}
            className="*:py-3"
            value={[Math.min(currentTime, duration)]}
            max={duration}
            step={0.1}
            onValueChange={(value) => seek(firstValue(value))}
          />
          <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
            <span className="tabular-nums">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
            <span className="flex w-28 items-center gap-2">
              <Volume2 aria-hidden="true" className="size-4 shrink-0" />
              <span id={`${id}-volume`} className="sr-only">
                Volume
              </span>
              <Slider
                aria-labelledby={`${id}-volume`}
                className="*:py-3"
                value={[volume]}
                onValueChange={(value) => changeVolume(firstValue(value))}
              />
            </span>
          </div>
        </div>
      </div>
      {hasError && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          This preview could not be played. Try again in a moment.
        </p>
      )}
    </div>
  );
}
