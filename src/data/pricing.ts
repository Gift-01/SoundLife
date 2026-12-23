import type { AddOn, Currency, Price, ServicePackage } from "@/types/pricing";

/**
 * How to set a price: give the amount in each currency, for example { NGN: 150000, USD: 120 }.
 * Leave a currency as null if it has no approved price. Nothing is converted between currencies.
 */
const ON_REQUEST: Price = { NGN: null, USD: null };
const usd = (amount: number): Price => ({ NGN: null, USD: amount });

const SONG = { singular: "song", plural: "songs" };
const EVENT_DAY = { singular: "event day", plural: "event days" };
const SESSION = { singular: "session", plural: "sessions" };

export const currencies: { code: Currency; label: string }[] = [
  { code: "USD", label: "US Dollars (USD)" },
  { code: "NGN", label: "Nigerian Naira (NGN)" },
];

/** The currency shown first. Change it to "NGN" once Naira prices are published. */
export const defaultCurrency: Currency = "USD";

export const packages: ServicePackage[] = [
  {
    id: "standard-mix",
    serviceId: "mixing-mastering",
    name: "Standard Mix",
    description: "A full stereo mix of your recorded tracks.",
    includes: ["Songs up to 10 minutes", "Typically 5 business days per song"],
    unit: SONG,
    price: usd(250),
    fixedPrice: true,
    featured: true,
  },
  {
    id: "mastering",
    serviceId: "mixing-mastering",
    name: "Mastering",
    description: "The final stage for a mix that is already finished.",
    includes: ["Songs up to 10 minutes", "Typically 5 business days per song"],
    unit: SONG,
    price: usd(75),
    fixedPrice: true,
    featured: false,
  },
  {
    id: "mix-master-bundle",
    serviceId: "mixing-mastering",
    name: "Mix + Master Bundle",
    description: "Mixing and mastering together, from recorded tracks to finished song.",
    includes: ["Songs up to 10 minutes", "Work starts after a 7-day waiting period"],
    unit: SONG,
    price: usd(300),
    fixedPrice: true,
    featured: true,
  },
  {
    id: "express-mix-bundle",
    serviceId: "mixing-mastering",
    name: "Express Mix Bundle",
    description: "For urgent releases that cannot wait for the standard queue.",
    includes: [
      "Songs up to 10 minutes",
      "Work starts after a 24-hour waiting period",
      "Then 2 to 3 working days per song",
    ],
    unit: SONG,
    price: usd(400),
    fixedPrice: true,
    featured: true,
  },
  {
    id: "event-sound",
    serviceId: "live-sound",
    name: "Event Sound Engineering",
    description: "An engineer for your concert, service or event.",
    includes: ["Front-of-house mixing", "Digital console operation", "Stage audio coordination"],
    unit: EVENT_DAY,
    price: ON_REQUEST,
    fixedPrice: false,
    featured: false,
  },
  {
    id: "multitrack-session",
    serviceId: "live-recording",
    name: "Multitrack Session",
    description: "Every source recorded on its own track.",
    includes: ["Session preparation", "Multitrack recording", "Recording management"],
    unit: SESSION,
    price: ON_REQUEST,
    fixedPrice: false,
    featured: false,
  },
  {
    id: "system-consultation",
    serviceId: "audio-systems",
    name: "System Consultation",
    description: "Advice and a plan before you buy equipment.",
    includes: ["Audio system design consultation", "Equipment recommendations"],
    unit: null,
    price: ON_REQUEST,
    fixedPrice: false,
    featured: false,
  },
  {
    id: "system-installation",
    serviceId: "audio-systems",
    name: "System Installation",
    description: "Coordination and setup of your new system.",
    includes: ["Installation coordination", "System configuration and optimisation"],
    unit: null,
    price: ON_REQUEST,
    fixedPrice: false,
    featured: false,
  },
];

export const addOns: AddOn[] = [
  {
    id: "song-add-on",
    serviceId: "mixing-mastering",
    name: "Add-on service",
    price: usd(100),
    perUnit: true,
  },
  {
    id: "monitor-mixing",
    serviceId: "live-sound",
    name: "Monitor mixing",
    price: ON_REQUEST,
    perUnit: true,
  },
  {
    id: "system-optimisation",
    serviceId: "live-sound",
    name: "Sound system optimisation",
    price: ON_REQUEST,
    perUnit: false,
  },
  {
    id: "post-production",
    serviceId: "live-recording",
    name: "Audio editing and post-production mixing",
    price: ON_REQUEST,
    perUnit: true,
  },
  {
    id: "training-support",
    serviceId: "audio-systems",
    name: "Technical training and support",
    price: ON_REQUEST,
    perUnit: false,
  },
];

/** Charges from the Terms and Conditions that depend on the files, so the calculator omits them. */
export const extraCharges: { label: string; charge: string }[] = [
  { label: "Songs over 10 minutes", charge: "$20 for each extra minute" },
  { label: "Songs of 20 minutes or longer", charge: "Charged as two songs" },
  { label: "Replacing audio files after mixing has started", charge: "$10 per file" },
  { label: "Revisions beyond those included", charge: "$50 each" },
];

export function getPackage(id: string) {
  return packages.find((item) => item.id === id);
}

/** The lowest published price for a service in one currency, or null if there is none. */
export function getStartingPackage(serviceId: string, currency: Currency) {
  return packages
    .filter((item) => item.serviceId === serviceId && item.price[currency] !== null)
    .toSorted((a, b) => (a.price[currency] ?? 0) - (b.price[currency] ?? 0))
    .at(0);
}

/**
 * Terms for the homepage comparison of the per-song packages, from the Terms and Conditions.
 * null means the supplied documents do not settle it yet, and the site shows "To be confirmed":
 * - Standard Mix waiting period: the Terms say "The Standard Mix and Master Bundle includes a
 *   7-day waiting period", which may or may not include the Standard Mix.
 * - Mix + Master Bundle turnaround after the waiting period is not stated.
 */
export const homepagePackages: {
  packageId: string;
  waitingPeriod: string | null;
  turnaround: string | null;
}[] = [
  { packageId: "standard-mix", waitingPeriod: null, turnaround: "Typically 5 business days per song" },
  {
    packageId: "mix-master-bundle",
    waitingPeriod: "7 days after your files and deposit are received",
    turnaround: null,
  },
  {
    packageId: "express-mix-bundle",
    waitingPeriod: "24 hours after your files and deposit are received",
    turnaround: "2 to 3 working days per song",
  },
];
