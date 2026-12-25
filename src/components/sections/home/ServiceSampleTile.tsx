"use client";

import { LoaderCircle, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { claimPlayback } from "@/lib/audio";

type ServiceSampleTileProps = {
  title: string;
  /** The audio played when the tile is clicked. Without one the tile is just a picture. */
  src?: string;
  children: ReactNode;
};

/** A homepage service tile. Clicking it plays or pauses its sample; it never navigates. */
export function ServiceSampleTile({ title, src, children }: ServiceSampleTileProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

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

  const Icon = isLoading ? LoaderCircle : isPlaying ? Pause : Play;

  return (
    <div className="reveal-image group relative isolate flex min-h-[260px] overflow-hidden rounded-2xl bg-muted">
      {children}
      {src && (
        <>
          <audio
            ref={audioRef}
            src={src}
            preload="none"
            onPlay={(event) => {
              claimPlayback(event.currentTarget);
              setIsPlaying(true);
            }}
            onPause={() => {
              setIsPlaying(false);
              setIsLoading(false);
            }}
            onWaiting={() => setIsLoading(true)}
            onPlaying={() => setIsLoading(false)}
            onEnded={() => setIsPlaying(false)}
          />
          <button
            type="button"
            onClick={toggle}
            aria-label={`${isPlaying ? "Pause" : "Play"} ${title} sample`}
            className="absolute inset-0 z-10 cursor-pointer focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none"
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute right-5 bottom-5 z-20 flex size-11 items-center justify-center rounded-full bg-[#f6f5f1] text-[#252722] transition-shadow ${
              isPlaying ? "ring-2 ring-copper ring-offset-2 ring-offset-[#1b1c18]" : ""
            }`}
          >
            <Icon
              className={`size-5 ${isLoading ? "animate-spin" : "fill-current"} ${
                !isPlaying && !isLoading ? "translate-x-px" : ""
              }`}
            />
          </span>
          {hasError && (
            <p role="alert" className="absolute top-3 left-3 z-20 rounded bg-black/70 px-2 py-1 text-sm text-white">
              This audio could not be played.
            </p>
          )}
        </>
      )}
    </div>
  );
}
