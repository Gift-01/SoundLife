import Image from "next/image";

import { Waveform } from "@/components/portfolio/Waveform";
import { waveforms } from "@/data/waveforms";
import type { Service, ServiceId } from "@/types/content";

const faderLevels = [62, 44, 70, 35, 55, 78, 48, 66];

function Faders() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" className="h-full w-full">
      {faderLevels.map((level, index) => {
        const x = 34 + index * 36;
        const y = 180 - level * 1.6;
        return (
          <g key={x}>
            <path d={`M${x} 24V180`} className="stroke-foreground/20" strokeWidth="3" />
            <path d={`M${x} ${y}V180`} className="stroke-primary" strokeWidth="3" />
            <rect x={x - 11} y={y - 8} width="22" height="16" rx="3" className="fill-foreground" />
          </g>
        );
      })}
    </svg>
  );
}

function EqualiserCurve() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" className="h-full w-full" fill="none">
      <path
        d="M0 50H320M0 100H320M0 150H320M64 0V200M128 0V200M192 0V200M256 0V200"
        className="stroke-foreground/15"
      />
      <path
        d="M0 170C30 170 34 92 70 92S112 128 142 128 182 54 214 54 252 98 276 98 304 160 320 178"
        className="stroke-primary"
        strokeWidth="4"
      />
      {[
        [70, 92],
        [142, 128],
        [214, 54],
        [276, 98],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="8" className="fill-foreground" />
      ))}
    </svg>
  );
}

function StackedTracks() {
  const { lead, keys, bass, drums } = waveforms;
  return (
    <div className="flex h-full flex-col justify-between">
      {[lead, keys, bass, drums].map((peaks, index) => (
        <Waveform
          key={index}
          peaks={peaks}
          className={index === 0 ? "h-1/5 w-full text-primary" : "h-1/5 w-full text-foreground/50"}
        />
      ))}
    </div>
  );
}

function CoveragePlan() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" className="h-full w-full" fill="none">
      <rect x="2" y="2" width="316" height="196" className="stroke-foreground/40" strokeWidth="2" />
      {[84, 236].map((x) => (
        <g key={x}>
          {[40, 75, 110, 145].map((radius, index) => (
            <path
              key={radius}
              d={`M${x - radius * 0.8} ${24 + radius * 0.6}A${radius} ${radius} 0 0 0 ${x + radius * 0.8} ${24 + radius * 0.6}`}
              className="stroke-primary"
              strokeWidth="3"
              opacity={1 - index * 0.22}
            />
          ))}
          <rect x={x - 16} y="12" width="32" height="16" rx="2" className="fill-foreground" />
        </g>
      ))}
    </svg>
  );
}

const visuals: Record<ServiceId, () => React.ReactNode> = {
  "mixing-mastering": Faders,
  "live-sound": EqualiserCurve,
  "live-recording": StackedTracks,
  "audio-systems": CoveragePlan,
};

/** The service photograph, or a drawing of the work itself until a photograph is supplied. */
export function ServiceVisual({ service }: { service: Service }) {
  const Visual = visuals[service.id];

  return (
    <div className="dark relative aspect-[16/10] overflow-hidden rounded-2xl bg-background p-8 text-foreground">
      {service.image ? (
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      ) : (
        <Visual />
      )}
    </div>
  );
}
