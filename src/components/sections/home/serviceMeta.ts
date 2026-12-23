import { AudioLines, Building2, SlidersHorizontal, Speaker } from "lucide-react";

import type { ServiceId } from "@/types/content";

/**
 * quoteNote is shown when a service has no published price. Short names and icons for the homepage's service index, and the anchor of each service card. */
export const serviceMeta: Record<
  ServiceId,
  { shortTitle: string; icon: typeof Speaker; enquiryLabel: string; quoteNote: string }
> = {
  "mixing-mastering": {
    shortTitle: "Mixing & Mastering",
    icon: SlidersHorizontal,
    enquiryLabel: "Enquire about a mix",
    quoteNote: "Quoted for each song",
  },
  "live-sound": {
    shortTitle: "Live Sound",
    icon: Speaker,
    enquiryLabel: "Enquire about an event",
    quoteNote: "Quoted for each event, based on its requirements",
  },
  "live-recording": {
    shortTitle: "Multitrack Recording",
    icon: AudioLines,
    enquiryLabel: "Enquire about a recording",
    quoteNote: "Quoted for each session, based on its requirements",
  },
  "audio-systems": {
    shortTitle: "Audio Systems",
    icon: Building2,
    enquiryLabel: "Enquire about a system",
    quoteNote: "Quoted for each project, based on the space and its requirements",
  },
};

export const serviceAnchor = (id: ServiceId) => `service-${id}`;
