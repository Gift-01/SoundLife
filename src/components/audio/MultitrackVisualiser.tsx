"use client";

import { useEffect, useRef, useState } from "react";

import { PlayButton } from "@/components/audio/PlayButton";
import { waveforms } from "@/data/waveforms";
import { claimPlayback } from "@/lib/audio";
import { formatTime } from "@/lib/format";
import { palette } from "@/lib/palette";
import { cn } from "@/lib/utils";

/*
 * An animated five-track session for the hero.
 *
 * Only the finished mix exists as audio (public/audio/sample-mix.wav). The four stems exist as
 * peak levels measured from their audio, so their shapes are genuine, but they cannot be played
 * separately. While the mix plays, each track moves with its own frequency band of the mix
 * (the bass with the lows, the lead with the upper mids, and so on), measured with the Web Audio
 * API. Before anything plays, the movement is an illustrative idle animation and is labelled as
 * such.
 *
 * Everything is drawn on one canvas in a requestAnimationFrame loop. Five tracks of up to 96
 * bars would otherwise be several hundred animated DOM nodes, which is slow on phones. React
 * state changes only when the playback status changes, never per frame.
 */

const AUDIO_SRC = "/audio/sample-mix.wav";
const DURATION_SECONDS = 10;
/** One pass of the idle playhead across the tracks. */
const IDLE_LOOP_SECONDS = 12;
/** Where the playhead rests when motion is reduced and nothing is playing. */
const STILL_POSITION = 0.36;

const COLOURS = {
  played: `${palette.charcoal}c7`,
  mixPlayed: palette.charcoal,
  upcoming: `${palette.charcoal}2e`,
  mixBand: `${palette.silver}99`,
  divider: `${palette.charcoal}1a`,
  playhead: palette.brandDeep,
};

type Track = {
  name: string;
  peaks: number[];
  /** The part of the mix's spectrum this track follows while playing, in Hz. */
  band: [number, number];
  /** Scales the band's loudness to 0–1. Low bands carry far more energy than high ones. */
  gain: number;
  /** How quickly it breathes in the idle animation, so no two tracks move alike. */
  idleRate: number;
  isMix?: boolean;
};

const tracks: Track[] = [
  { name: "Lead", peaks: waveforms.lead, band: [1000, 4000], gain: 1.6, idleRate: 1.3 },
  { name: "Keys", peaks: waveforms.keys, band: [250, 1200], gain: 0.9, idleRate: 0.8 },
  { name: "Bass", peaks: waveforms.bass, band: [40, 180], gain: 0.8, idleRate: 0.55 },
  { name: "Drums", peaks: waveforms.drums, band: [5000, 10000], gain: 2.4, idleRate: 1.9 },
  { name: "Mix", peaks: waveforms.sampleMix, band: [40, 10000], gain: 1.5, idleRate: 1, isMix: true },
];

type Status = "idle" | "loading" | "playing" | "paused";

/** A repeatable pseudo-random number in [0, 1) for bar j of track i. */
function jitter(i: number, j: number) {
  const x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/** Reduces peaks to `count` bars, keeping the loudest value in each group. */
function resample(peaks: number[], count: number) {
  return Array.from({ length: count }, (_, j) => {
    const start = Math.floor((j * peaks.length) / count);
    const end = Math.max(start + 1, Math.floor(((j + 1) * peaks.length) / count));
    return Math.max(...peaks.slice(start, end)) / 100;
  });
}

type Analysis = { context: AudioContext; analyser: AnalyserNode; bins: Uint8Array<ArrayBuffer> };

export function MultitrackVisualiser({ className }: { className?: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const metersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const timeRef = useRef<HTMLSpanElement>(null);
  const analysisRef = useRef<Analysis | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [hasError, setHasError] = useState(false);
  /** False if the browser cannot analyse the audio; it then plays without reacting. */
  const [isReactive, setIsReactive] = useState(true);

  // Values the drawing loop reads and writes every frame, kept out of React state.
  const frame = useRef({
    status: "idle" as Status,
    progress: 0,
    levels: tracks.map(() => 0),
    idleTime: 0,
    reducedMotion: false,
    visible: true,
    draw: () => {},
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const audio = audioRef.current;
    const context2d = canvas?.getContext("2d");
    if (!canvas || !audio || !context2d) return;
    const state = frame.current;

    let width = 0;
    let height = 0;
    let bars: number[][] = [];
    let raf = 0;
    let lastTimestamp = 0;
    let lastSecond = -1;

    function layout() {
      const box = canvas!.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas!.width = Math.round(width * ratio);
      canvas!.height = Math.round(height * ratio);
      context2d!.setTransform(ratio, 0, 0, ratio, 0, 0);
      // About one bar every 6px: 40 or so on phones, up to 96 on wide screens.
      const count = Math.min(96, Math.max(32, Math.floor(width / 6)));
      bars = tracks.map(({ peaks }) => resample(peaks, count));
    }

    /** Reads how loud each track's band of the mix is, easing so the motion is not jittery. */
    function measureLevels() {
      const analysis = analysisRef.current;
      if (!analysis) return;
      const { analyser, bins, context } = analysis;
      analyser.getByteFrequencyData(bins);
      const hzPerBin = context.sampleRate / analyser.fftSize;
      tracks.forEach(({ band: [low, high], gain }, i) => {
        const from = Math.max(1, Math.floor(low / hzPerBin));
        const to = Math.min(bins.length - 1, Math.ceil(high / hzPerBin));
        let sum = 0;
        for (let k = from; k <= to; k++) sum += bins[k];
        // A gentle curve, so quiet passages still move and loud ones do not sit at the top.
        const target = Math.min(1, (((sum / (to - from + 1)) / 255) * gain) ** 1.4);
        const previous = state.levels[i];
        // Rise quickly, fall slowly, like a level meter.
        state.levels[i] = previous + (target - previous) * (target > previous ? 0.55 : 0.12);
      });
    }

    function draw() {
      const ctx = context2d!;
      ctx.clearRect(0, 0, width, height);
      const rowHeight = height / tracks.length;
      const isPlaying = state.status === "playing" || state.status === "loading";
      const isAnimated = !state.reducedMotion;
      const playX = state.progress * width;
      const t = state.idleTime;

      tracks.forEach((track, i) => {
        const top = i * rowHeight;
        const middle = top + rowHeight / 2;
        if (track.isMix) {
          ctx.fillStyle = COLOURS.mixBand;
          ctx.fillRect(0, top, width, rowHeight);
        }
        if (i > 0) {
          ctx.fillStyle = COLOURS.divider;
          ctx.fillRect(0, top, width, 1);
        }

        const values = bars[i];
        const pitch = width / values.length;
        const barWidth = Math.max(1.5, pitch * 0.55);
        const maxHalf = rowHeight * (track.isMix ? 0.42 : 0.34);
        const level = state.levels[i];

        values.forEach((peak, j) => {
          const random = jitter(i, j);
          let scale = 1;
          if (isAnimated && state.status === "idle") {
            // Two slow sines at different speeds per bar, so the breathing never lines up.
            scale =
              0.84 +
              0.1 * Math.sin(t * track.idleRate * (0.7 + random) + random * 6.283) +
              0.06 * Math.sin(t * 0.37 * (1 + random) + j * 0.9);
          } else if (isAnimated && isPlaying) {
            // Follows this track's band of the mix; each bar reacts by a different amount.
            scale = 0.62 + level * (0.35 + random * 0.45);
          } else if (isAnimated && state.status === "paused") {
            scale = 0.62 + level * (0.35 + random * 0.45);
          }
          const half = Math.max(1, peak * maxHalf * scale);
          const x = j * pitch + (pitch - barWidth) / 2;
          const isPlayed = x + barWidth / 2 <= playX && state.status !== "idle";
          ctx.fillStyle = isPlayed
            ? track.isMix
              ? COLOURS.mixPlayed
              : COLOURS.played
            : track.isMix && state.status === "idle"
              ? `${palette.charcoal}8c`
              : COLOURS.upcoming;
          ctx.fillRect(x, middle - half, barWidth, half * 2);
        });
      });

      ctx.fillStyle = COLOURS.playhead;
      ctx.fillRect(Math.round(playX) - 0.75, 0, 1.5, height);

      metersRef.current.forEach((meter, i) => {
        if (meter) meter.style.transform = `scaleY(${isPlaying || state.status === "paused" ? state.levels[i] : 0})`;
      });
    }

    function tick(timestamp: number) {
      const elapsed = lastTimestamp ? Math.min((timestamp - lastTimestamp) / 1000, 0.1) : 0;
      lastTimestamp = timestamp;

      if (state.status === "playing" || state.status === "loading") {
        const duration = audio!.duration || DURATION_SECONDS;
        state.progress = Math.min(audio!.currentTime / duration, 1);
        if (!state.reducedMotion) measureLevels();
        const second = Math.floor(audio!.currentTime);
        if (second !== lastSecond && timeRef.current) {
          lastSecond = second;
          timeRef.current.textContent = formatTime(audio!.currentTime);
        }
      } else if (state.status === "idle") {
        state.idleTime += elapsed;
        state.progress = (state.idleTime % IDLE_LOOP_SECONDS) / IDLE_LOOP_SECONDS;
      }

      draw();
      raf = shouldRun() ? requestAnimationFrame(tick) : 0;
    }

    /** The loop runs only while there is something to animate and the tracks are on screen. */
    function shouldRun() {
      if (!state.visible) return false;
      if (state.status === "playing" || state.status === "loading") return true;
      return state.status === "idle" && !state.reducedMotion;
    }

    function start() {
      if (raf || !shouldRun()) return draw();
      lastTimestamp = 0;
      raf = requestAnimationFrame(tick);
    }

    state.draw = start;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyMotion = () => {
      state.reducedMotion = motion.matches;
      if (state.reducedMotion && state.status === "idle") state.progress = STILL_POSITION;
      start();
    };
    motion.addEventListener("change", applyMotion);

    const resize = new ResizeObserver(() => {
      layout();
      draw();
    });
    resize.observe(canvas);

    const visibility = new IntersectionObserver(([entry]) => {
      state.visible = entry.isIntersecting;
      start();
    });
    visibility.observe(canvas);

    layout();
    applyMotion();

    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      motion.removeEventListener("change", applyMotion);
      resize.disconnect();
      visibility.disconnect();
      audio.pause();
      void analysisRef.current?.context.close();
      analysisRef.current = null;
    };
  }, []);

  function updateStatus(next: Status) {
    frame.current.status = next;
    setStatus(next);
    frame.current.draw();
  }

  /** Created on the first press, inside the click, as browsers require for audio. */
  function connectAnalyser(audio: HTMLAudioElement) {
    if (analysisRef.current) return;
    if (typeof AudioContext === "undefined") return setIsReactive(false);
    try {
      const context = new AudioContext();
      const analyser = context.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = 0.7;
      context.createMediaElementSource(audio).connect(analyser);
      analyser.connect(context.destination);
      analysisRef.current = { context, analyser, bins: new Uint8Array(analyser.frequencyBinCount) };
    } catch {
      // Playback still works without analysis; the tracks then hold their shape while playing.
      analysisRef.current = null;
      setIsReactive(false);
    }
  }

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) return audio.pause();

    connectAnalyser(audio);
    await analysisRef.current?.context.resume();
    if (frame.current.status === "idle") audio.currentTime = 0;
    try {
      await audio.play();
      setHasError(false);
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setHasError(true);
    }
  }

  const statusText = {
    idle: "Illustrative animation. Press play to listen.",
    loading: "Loading the demonstration mix",
    playing: isReactive ? "Playing. Tracks follow their part of the mix." : "Playing",
    paused: "Paused",
  }[status];

  return (
    <figure
      aria-labelledby="multitrack-title"
      className={cn("flex size-full flex-col bg-card p-5 sm:p-8", className)}
    >
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        preload="none"
        onPlay={(event) => {
          claimPlayback(event.currentTarget);
          updateStatus("loading");
        }}
        onPlaying={() => updateStatus("playing")}
        onWaiting={() => updateStatus("loading")}
        onPause={(event) => {
          if (!event.currentTarget.ended) updateStatus("paused");
        }}
        onEnded={() => {
          frame.current.levels = tracks.map(() => 0);
          if (timeRef.current) timeRef.current.textContent = formatTime(0);
          updateStatus("idle");
        }}
      />

      <div className="flex items-center gap-3 border-b pb-4 sm:gap-4">
        <PlayButton
          size="sm"
          isPlaying={status === "playing"}
          isLoading={status === "loading"}
          label="demonstration mix"
          onClick={toggle}
        />
        <div className="min-w-0 flex-1">
          <p className="flex items-baseline justify-between gap-3">
            <span id="multitrack-title" className="font-medium">
              Demonstration session
            </span>
            <span className="shrink-0 text-[0.9375rem] text-muted-foreground tabular-nums">
              <span ref={timeRef}>0:00</span> / {formatTime(DURATION_SECONDS)}
            </span>
          </p>
          <p aria-live="polite" className="text-sm text-pretty text-muted-foreground">
            {statusText}
          </p>
        </div>
      </div>

      <div className="relative mt-2 grid min-h-[220px] flex-1 grid-cols-[4.5rem_1fr] sm:min-h-[260px] sm:grid-cols-[5rem_1fr]">
        <ul aria-label="Tracks" className="grid grid-rows-5">
          {tracks.map(({ name, isMix }, i) => (
            <li
              key={name}
              className={cn(
                "flex items-center gap-2 border-t first:border-t-0",
                isMix ? "font-semibold text-foreground" : "text-muted-foreground",
              )}
            >
              <span
                aria-hidden="true"
                className="relative h-5 w-[3px] shrink-0 overflow-hidden rounded-full bg-foreground/10"
              >
                <span
                  ref={(element) => {
                    metersRef.current[i] = element;
                  }}
                  className="absolute inset-0 origin-bottom scale-y-0 bg-primary"
                />
              </span>
              <span className="text-label">{name}</span>
            </li>
          ))}
        </ul>
        <div className="relative">
          <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
        </div>
      </div>

      <figcaption className="mt-4 border-t pt-4 text-[0.9375rem] text-muted-foreground">
        Demonstration audio created for this website, not client work.{" "}
        <a
          href="/services#compare-mix-master"
          className="font-medium text-foreground underline decoration-primary underline-offset-4"
        >
          Compare the mix and master
        </a>
      </figcaption>
      {hasError && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          This audio could not be played. Try again in a moment.
        </p>
      )}
    </figure>
  );
}
