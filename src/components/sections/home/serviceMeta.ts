import type { ServiceId } from "@/types/content";

/**
 * Homepage wording for each service: a short name, the enquiry button label, and the quoteNote shown
 * when a service has no published price. serviceAnchor is the id of each homepage service card. */
export const serviceMeta: Record<
  ServiceId,
  { shortTitle: string; enquiryLabel: string; quoteNote: string }
> = {
  "mixing-mastering": {
    shortTitle: "Mixing & Mastering",
    enquiryLabel: "Enquire about a mix",
    quoteNote: "Quoted for each song",
  },
  "live-sound": {
    shortTitle: "Live Sound",
    enquiryLabel: "Enquire about an event",
    quoteNote: "Quoted for each event, based on its requirements",
  },
  "live-recording": {
    shortTitle: "Multitrack Recording",
    enquiryLabel: "Enquire about a recording",
    quoteNote: "Quoted for each session, based on its requirements",
  },
  "audio-systems": {
    shortTitle: "Audio Systems",
    enquiryLabel: "Enquire about a system",
    quoteNote: "Quoted for each project, based on the space and its requirements",
  },
};

export const serviceAnchor = (id: ServiceId) => `service-${id}`;
