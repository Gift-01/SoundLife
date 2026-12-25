import { defaultCurrency, packages } from "@/data/pricing";
import { formatMoney } from "@/lib/format";
import { canBookInstantly } from "@/lib/quote";
import type { ServiceId } from "@/types/content";

/** How each service is priced when it has no published price. Used wherever prices are shown. */
const quoteNotes: Record<ServiceId, string> = {
  "mixing-mastering": "Quoted for each song",
  "live-sound": "Quoted for each event, based on its requirements",
  "live-recording": "Quoted for each session, based on its requirements",
  "audio-systems": "Quoted for each project, based on the space and its requirements",
};

/** Fixed-price packages with a published price in the display currency, cheapest first. */
export function getBookablePackages(serviceId: ServiceId) {
  return packages
    .filter((item) => item.serviceId === serviceId && canBookInstantly(item))
    .filter((item) => item.price[defaultCurrency] !== null)
    .toSorted((a, b) => (a.price[defaultCurrency] ?? 0) - (b.price[defaultCurrency] ?? 0));
}

export type PriceSummary =
  | { kind: "fixed"; amount: string; unit: string | null }
  | { kind: "quoted"; note: string };

/** The lowest published price of a service, or how it is quoted when it has none. */
export function getPriceSummary(serviceId: ServiceId): PriceSummary {
  const cheapest = getBookablePackages(serviceId).at(0);
  const amount = cheapest?.price[defaultCurrency];
  if (!cheapest || amount == null) return { kind: "quoted", note: quoteNotes[serviceId] };
  return {
    kind: "fixed",
    amount: formatMoney(amount, defaultCurrency),
    unit: cheapest.unit?.singular ?? null,
  };
}

/** A package's price as display text, such as "US$250 per song". */
export function formatPackagePrice(item: (typeof packages)[number]) {
  const amount = item.price[defaultCurrency];
  if (amount == null) return null;
  return `${formatMoney(amount, defaultCurrency)}${item.unit ? ` per ${item.unit.singular}` : ""}`;
}
