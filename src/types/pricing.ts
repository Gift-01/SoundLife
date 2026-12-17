import type { ServiceId } from "@/types/content";

export type Currency = "NGN" | "USD";

/** Each currency is set separately and never converted. null means "not set yet". */
export type Price = Record<Currency, number | null>;

export type ServicePackage = {
  id: string;
  serviceId: ServiceId;
  name: string;
  description: string;
  includes: string[];
  /** What is being counted, or null when a quantity makes no sense. */
  unit: { singular: string; plural: string } | null;
  price: Price;
  /** Fixed-price packages can be booked instantly once they have a price. */
  fixedPrice: boolean;
  featured: boolean;
};

export type AddOn = {
  id: string;
  serviceId: ServiceId;
  name: string;
  price: Price;
  /** Multiply by the number of units, or charge once. */
  perUnit: boolean;
};

export type QuoteLine = {
  label: string;
  quantity: number;
  unitPrice: number | null;
  amount: number | null;
};

export type Quote = {
  currency: Currency;
  lines: QuoteLine[];
  /** null when any line has no price, so a partial total is never shown as final. */
  total: number | null;
};
