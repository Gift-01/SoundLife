"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { PlayButton } from "@/components/audio/PlayButton";
import { useAudioPosition } from "@/components/audio/useAudioPosition";
import { PlayedWaveform, WaveformScrubber } from "@/components/audio/WaveformScrubber";
import { claimPlayback } from "@/lib/audio";
import { formatTime } from "@/lib/format";

type CompactPlayerProps = {
  title: string;
  src: string;
  peaks: number[];
  durationSeconds: number;
};

/** A play button, a small seekable waveform and the time. Loads nothing until play is pressed. */
export function CompactPlayer({ title, src, peaks, durationSeconds }: CompactPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [duration, setDuration] = useState(durationSeconds);
  const getAudio = useCallback(() => audioRef.current, []);
  const [position, setPosition] = useAudioPosition(getAudio, isPlaying);

  useEffect(() => {
    const audio = audioRef.current;
    return () => audio?.pause();
  }, []);

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) return audio.pause();
    try {
      await audio.play();
      setHasError(false);
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setHasError(true);
    }
  }

  function seek(seconds: number) {
    if (audioRef.current) audioRef.current.currentTime = seconds;
    setPosition(seconds);
  }

  return (
    <div role="group" aria-label={`Audio: ${title}`}>
      <audio
        ref={audioRef}
        src={src}
        preload="none"
        onPlay={(event) => {
          claimPlayback(event.currentTarget);
          setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
        onWaiting={() => setIsLoading(true)}
        onPlaying={() => setIsLoading(false)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onEnded={() => seek(0)}
      />
      <div className="flex items-center gap-4">
        <PlayButton
          size="sm"
          isPlaying={isPlaying}
          isLoading={isLoading}
          label={title}
          onClick={toggle}
        />
        <WaveformScrubber
          label={`Playback position, ${title}`}
          currentTime={position}
          duration={duration}
          onSeek={seek}
          onToggle={toggle}
          className="h-11 flex-1"
        >
          <PlayedWaveform peaks={peaks} className="inset-y-1.5" />
        </WaveformScrubber>
        <span className="w-9 shrink-0 text-right text-sm text-muted-foreground tabular-nums">
          {formatTime(isPlaying || position > 0 ? position : duration)}
        </span>
      </div>
      {hasError && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          This audio could not be played. Try again in a moment.
        </p>
      )}
    </div>
  );
}
