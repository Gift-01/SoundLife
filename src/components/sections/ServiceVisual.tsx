import Image from "next/image";

import { homeImage, serviceImageKeys } from "@/lib/home-images";
import { cn } from "@/lib/utils";
import type { Service, ServiceId } from "@/types/content";

/*
 * Technical drawings that stand in for service photographs. They share one system: a 320×200
 * plan on a faint 20px grid, charcoal for equipment and structure, and cyan for the single
 * thing that matters in each (the master fader, the signal path, the armed track, the coverage).
 */

const gridPath = [
  ...Array.from({ length: 9 }, (_, i) => `M0 ${(i + 1) * 20}H320`),
  ...Array.from({ length: 15 }, (_, i) => `M${(i + 1) * 20} 0V200`),
].join("");

function Plan({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label={label} className="size-full" fill="none">
      <path d={gridPath} className="stroke-foreground/[0.06]" strokeWidth="1" />
      {children}
    </svg>
  );
}

const channelLevels = [62, 44, 70, 35, 55, 78, 48];

/** A console's channel faders, with the master fader in cyan. */
function MixingConsole() {
  return (
    <Plan label="Drawing of mixing console faders">
      {channelLevels.map((level, index) => {
        const x = 36 + index * 32;
        const y = 170 - level * 1.5;
        return (
          <g key={x}>
            <path d={`M${x} 34V170`} className="stroke-foreground/20" strokeWidth="3" />
            <rect x={x - 10} y={y - 6} width="20" height="12" rx="2" className="fill-foreground" />
          </g>
        );
      })}
      <path d="M266 30V174" className="stroke-foreground/30" strokeDasharray="3 4" />
      <path d="M290 34V170" className="stroke-foreground/20" strokeWidth="3" />
      <rect x="279" y="60" width="22" height="14" rx="2" className="fill-primary" />
      <text x="290" y="190" textAnchor="middle" className="fill-foreground/60 text-[10px] font-semibold tracking-widest">
        MASTER
      </text>
    </Plan>
  );
}

const audienceDots = Array.from({ length: 4 }, (_, row) =>
  Array.from({ length: 11 }, (_, col) => [60 + col * 20, 108 + row * 14]),
)
  .flat()
  .filter(([x, y]) => !(y > 140 && x > 130 && x < 190));

/** A stage plan: speakers, performers with wedge monitors, the audience and the desk. */
function StagePlan() {
  return (
    <Plan label="Drawing of a stage, audience and sound desk">
      <rect x="48" y="18" width="224" height="62" rx="2" className="stroke-foreground/40" strokeWidth="2" />
      <rect x="18" y="24" width="20" height="44" rx="2" className="fill-foreground" />
      <rect x="282" y="24" width="20" height="44" rx="2" className="fill-foreground" />
      {[116, 160, 204].map((x) => (
        <g key={x}>
          <circle cx={x} cy="42" r="6" className="fill-foreground" />
          <path d={`M${x - 10} 64H${x + 10}L${x + 6} 72H${x - 6}Z`} className="fill-foreground/50" />
        </g>
      ))}
      {audienceDots.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2" className="fill-foreground/25" />
      ))}
      <path d="M160 80V158" className="stroke-primary" strokeWidth="3" />
      <rect x="132" y="158" width="56" height="26" rx="2" className="fill-foreground" />
    </Plan>
  );
}

const lanes = [
  [[62, 304]],
  [[62, 196], [206, 304]],
  [[62, 304]],
  [[62, 150], [160, 304]],
  [[62, 304]],
];
const ARMED_LANE = 2;

/** Recorded tracks as separate lanes, one armed for recording in cyan. */
function TrackLanes() {
  return (
    <Plan label="Drawing of separate recorded tracks">
      {lanes.map((clips, lane) => {
        const y = 18 + lane * 34;
        const isArmed = lane === ARMED_LANE;
        return (
          <g key={lane}>
            <rect x="14" y={y} width="38" height="24" rx="2" className="fill-foreground/10" />
            <circle cx="33" cy={y + 12} r="5" className={isArmed ? "fill-primary" : "fill-foreground/30"} />
            {clips.map(([start, end]) => (
              <g key={start}>
                <rect
                  x={start}
                  y={y}
                  width={end - start}
                  height="24"
                  rx="3"
                  className={isArmed ? "fill-primary/15 stroke-primary" : "fill-foreground/[0.07] stroke-foreground/40"}
                  strokeWidth="1.5"
                />
                <path d={`M${start + 6} ${y + 12}H${end - 6}`} className={isArmed ? "stroke-primary" : "stroke-foreground/30"} />
              </g>
            ))}
          </g>
        );
      })}
    </Plan>
  );
}

/** A room plan with two loudspeakers, their coverage and the seating. */
function CoveragePlan() {
  return (
    <Plan label="Drawing of loudspeaker coverage in a room">
      <rect x="10" y="10" width="300" height="180" rx="2" className="stroke-foreground/40" strokeWidth="2" />
      {[3, 4, 5, 6].map((row) =>
        [0, 1, 2, 3, 4, 5, 6, 7].map((seat) => (
          <rect
            key={`${row}-${seat}`}
            x={56 + seat * 28 - (seat > 3 ? -8 : 0)}
            y={row * 24 + 30}
            width="18"
            height="8"
            rx="1"
            className="fill-foreground/15"
          />
        )),
      )}
      {/* The coverage stays inside the room. This drawing appears once per page, so the id is unique. */}
      <clipPath id="coverage-room">
        <rect x="11" y="11" width="298" height="178" />
      </clipPath>
      {[84, 236].map((x) => (
        <g key={x} clipPath="url(#coverage-room)">
          {[36, 64, 92, 120].map((radius, index) => (
            <path
              key={radius}
              d={`M${x - radius * 0.8} ${24 + radius * 0.6}A${radius} ${radius} 0 0 0 ${x + radius * 0.8} ${24 + radius * 0.6}`}
              className="stroke-primary"
              strokeWidth="2.5"
              opacity={1 - index * 0.22}
            />
          ))}
          <rect x={x - 16} y="14" width="32" height="16" rx="2" className="fill-foreground" />
        </g>
      ))}
    </Plan>
  );
}

const visuals: Record<ServiceId, () => React.ReactNode> = {
  "mixing-mastering": MixingConsole,
  "live-sound": StagePlan,
  "live-recording": TrackLanes,
  "audio-systems": CoveragePlan,
};

type ServiceVisualProps = { service: Service; className?: string; sizes?: string };

/** The service photograph, or a drawing of the work itself until a photograph is supplied. */
export function ServiceVisual({ service, className, sizes }: ServiceVisualProps) {
  const Visual = visuals[service.id];
  const image = service.image ?? homeImage(serviceImageKeys[service.id]);

  return (
    <div className={cn("relative aspect-[16/10] overflow-hidden rounded-2xl bg-muted", className)}>
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 p-6 sm:p-8">
          <Visual />
        </div>
      )}
    </div>
  );
}
