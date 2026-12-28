import fs from "node:fs";
import path from "node:path";

import type { ServiceId, SiteImage } from "@/types/content";

/**
 * The site's studio images (docs/homepage-image-prompts.md). Each one is used only if its file
 * is in public/images/home/, checked when the page is built, so a missing image leaves its place
 * as it was instead of showing a broken picture. They are AI-generated, so the descriptions say
 * what is shown without claiming it is Lifesound's own studio. Server Components only (it reads
 * the file system).
 */
const homeImageFiles = {
  hero: {
    file: "lifesound-hero-studio.webp",
    alt: "A recording studio control room with a mixing console, studio monitors and a vocal booth",
  },
  mixingConsole: {
    file: "lifesound-mixing-console.webp",
    alt: "Close-up of the faders and controls of a mixing console",
  },
  vocalBooth: {
    file: "lifesound-vocal-booth.webp",
    alt: "A condenser microphone and headphones in a vocal booth, seen through glass",
  },
  audioEngineering: {
    file: "lifesound-audio-engineering.webp",
    alt: "An audio engineer working at a mixing console",
  },
  studioEquipment: {
    file: "lifesound-studio-equipment.webp",
    alt: "Studio headphones, a microphone and cables on a desk",
  },
  studioAtmosphere: {
    file: "lifesound-studio-atmosphere.webp",
    alt: "A recording studio at night in low amber light",
  },
  /** A real portrait of Lifesound's engineer. Never a generated or stock picture. */
  engineerPortrait: {
    file: "lifesound-engineer-portrait.webp",
    alt: "Lifesound's engineer in the studio",
  },
  productionProcess: {
    file: "lifesound-production-process.webp",
    alt: "An audio workstation with a multitrack waveform on screen, a keyboard and headphones",
  },
} as const;

export type HomeImageKey = keyof typeof homeImageFiles;

export function homeImage(key: HomeImageKey): SiteImage | null {
  const { file, alt } = homeImageFiles[key];
  const exists = fs.existsSync(path.join(process.cwd(), "public", "images", "home", file));
  return exists ? { src: `/images/home/${file}`, alt } : null;
}

/** Which image illustrates each service, in the homepage work grid and on the Services page. */
export const serviceImageKeys: Record<ServiceId, HomeImageKey> = {
  "mixing-mastering": "mixingConsole",
  "live-sound": "audioEngineering",
  "live-recording": "vocalBooth",
  "audio-systems": "studioEquipment",
};
