import type { AddOn, Currency, Price, ServicePackage } from "@/types/pricing";

/**
 * How to set a price: replace NOT_SET with the amount in each currency, for example
 *   price: { NGN: 150000, USD: 120 },
 * Leave a currency as null if it has no approved price. Nothing is converted between currencies.
 */
const NOT_SET: Price = { NGN: null, USD: null };

const SONG = { singular: "song", plural: "songs" };
const EVENT_DAY = { singular: "event day", plural: "event days" };
const SESSION = { singular: "session", plural: "sessions" };

export const currencies: { code: Currency; label: string }[] = [
  { code: "NGN", label: "Nigerian Naira (NGN)" },
  { code: "USD", label: "US Dollars (USD)" },
];

export const packages: ServicePackage[] = [
  {
    id: "stereo-mix",
    serviceId: "mixing-mastering",
    name: "Stereo Mix",
    description: "A full mix of your recorded tracks.",
    includes: ["Vocal mixing", "Instrumental balancing", "Audio processing"],
    unit: SONG,
    price: NOT_SET,
    fixedPrice: true,
    featured: false,
  },
  {
    id: "stereo-master",
    serviceId: "mixing-mastering",
    name: "Stereo Master",
    description: "The final stage for a mix that is already finished.",
    includes: ["Stereo mastering", "Level and tone matched between songs"],
    unit: SONG,
    price: NOT_SET,
    fixedPrice: true,
    featured: false,
  },
  {
    id: "mix-and-master",
    serviceId: "mixing-mastering",
    name: "Mix and Master",
    description: "From recorded tracks to a release-ready song.",
    includes: ["Everything in Stereo Mix", "Everything in Stereo Master"],
    unit: SONG,
    price: NOT_SET,
    fixedPrice: true,
    featured: true,
  },
  {
    id: "event-sound",
    serviceId: "live-sound",
    name: "Event Sound Engineering",
    description: "An engineer for your concert, service or event.",
    includes: ["Front-of-house mixing", "Digital console operation", "Sound check"],
    unit: EVENT_DAY,
    price: NOT_SET,
    fixedPrice: false,
    featured: true,
  },
  {
    id: "multitrack-session",
    serviceId: "live-recording",
    name: "Multitrack Session",
    description: "Every source recorded on its own track.",
    includes: ["Session preparation", "Multitrack recording"],
    unit: SESSION,
    price: NOT_SET,
    fixedPrice: false,
    featured: true,
  },
  {
    id: "system-consultation",
    serviceId: "audio-systems",
    name: "System Consultation",
    description: "Advice and a plan before you buy equipment.",
    includes: ["Audio system planning", "Equipment recommendations"],
    unit: null,
    price: NOT_SET,
    fixedPrice: false,
    featured: false,
  },
  {
    id: "system-installation",
    serviceId: "audio-systems",
    name: "System Installation",
    description: "Coordination and setup of your new system.",
    includes: ["Installation coordination", "Configuration and optimisation"],
    unit: null,
    price: NOT_SET,
    fixedPrice: false,
    featured: false,
  },
];

export const addOns: AddOn[] = [
  {
    id: "extra-processing",
    serviceId: "mixing-mastering",
    name: "Additional audio processing",
    price: NOT_SET,
    perUnit: true,
  },
  {
    id: "monitor-mixing",
    serviceId: "live-sound",
    name: "Monitor mixing",
    price: NOT_SET,
    perUnit: true,
  },
  {
    id: "system-optimisation",
    serviceId: "live-sound",
    name: "Sound system optimisation",
    price: NOT_SET,
    perUnit: false,
  },
  {
    id: "post-production",
    serviceId: "live-recording",
    name: "Post-production",
    price: NOT_SET,
    perUnit: true,
  },
  {
    id: "technical-consultation",
    serviceId: "audio-systems",
    name: "Technical consultation",
    price: NOT_SET,
    perUnit: false,
  },
];

export function getPackage(id: string) {
  return packages.find((item) => item.id === id);
}
