type WaveformProps = { peaks: number[]; className?: string };

/** Decorative waveform drawn from measured peak levels. Colour it with a text-* class. */
export function Waveform({ peaks, className }: WaveformProps) {
  const path = peaks
    .map((peak, index) => `M${index * 3} ${50 - peak / 2}h2v${peak}h-2z`)
    .join("");

  return (
    <svg
      viewBox={`0 0 ${peaks.length * 3 - 1} 100`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path d={path} fill="currentColor" />
    </svg>
  );
}
