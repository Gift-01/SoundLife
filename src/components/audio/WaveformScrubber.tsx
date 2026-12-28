"use client";

import { useRef } from "react";

import { Waveform } from "@/components/portfolio/Waveform";
import { formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";

type WaveformScrubberProps = {
  label: string;
  currentTime: number;
  duration: number;
  onSeek: (seconds: number) => void;
  /** Space toggles playback while the waveform has focus. */
  onToggle: () => void;
  children: React.ReactNode;
  className?: string;
};

const SEEK_STEP_SECONDS = 1;

/**
 * The waveform as a playback position slider: click or drag to seek, or use the arrow keys,
 * Home and End. Draw the waveform inside it with PlayedWaveform.
 */
export function WaveformScrubber({
  label,
  currentTime,
  duration,
  onSeek,
  onToggle,
  children,
  className,
}: WaveformScrubberProps) {
  const ref = useRef<HTMLDivElement>(null);
  const progress = duration > 0 ? Math.min(currentTime / duration, 1) : 0;

  function seekToPointer(clientX: number) {
    const box = ref.current?.getBoundingClientRect();
    if (!box || duration <= 0) return;
    const fraction = Math.min(Math.max((clientX - box.left) / box.width, 0), 1);
    onSeek(fraction * duration);
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    const keys: Record<string, () => void> = {
      ArrowLeft: () => onSeek(Math.max(currentTime - SEEK_STEP_SECONDS, 0)),
      ArrowDown: () => onSeek(Math.max(currentTime - SEEK_STEP_SECONDS, 0)),
      ArrowRight: () => onSeek(Math.min(currentTime + SEEK_STEP_SECONDS, duration)),
      ArrowUp: () => onSeek(Math.min(currentTime + SEEK_STEP_SECONDS, duration)),
      Home: () => onSeek(0),
      End: () => onSeek(duration),
      " ": onToggle,
    };
    const action = keys[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  }

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={Math.round(duration)}
      aria-valuenow={Math.round(currentTime)}
      aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
      onKeyDown={handleKeyDown}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        seekToPointer(event.clientX);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) seekToPointer(event.clientX);
      }}
      style={{ "--progress": `${progress * 100}%` } as React.CSSProperties}
      className={cn("relative cursor-pointer touch-none select-none rounded-xs", className)}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-(--progress) w-0.5 -translate-x-1/2 bg-primary"
      />
    </div>
  );
}

type PlayedWaveformProps = { peaks: number[]; className?: string };

/** The played part in charcoal and the rest at 25%, split at the scrubber's --progress. */
export function PlayedWaveform({ peaks, className }: PlayedWaveformProps) {
  return (
    <div className={cn("absolute inset-0", className)}>
      <Waveform peaks={peaks} className="absolute inset-0 size-full text-foreground/25" />
      <Waveform
        peaks={peaks}
        className="absolute inset-0 size-full text-foreground [clip-path:inset(0_calc(100%-var(--progress))_0_0)]"
      />
    </div>
  );
}
