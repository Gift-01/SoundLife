import type { ServiceId } from "@/types/content";
import type { Currency } from "@/types/pricing";

export type BookingPath = "quotation" | "instant";

export type BookingValues = {
  path: BookingPath;
  serviceId: ServiceId | "";
  packageId: string;
  units: string;
  addOnIds: string[];
  currency: Currency;
  description: string;
  /** A date such as "2026-05-31", or empty. */
  preferredDate: string;
  /** One web address per line. */
  referenceLinks: string;
  budget: string;
  fullName: string;
  organisation: string;
  email: string;
  phone: string;
  whatsapp: string;
  country: string;
  hasAcceptedTerms: boolean;
};

export type FormErrors<Values> = Partial<Record<keyof Values, string>>;

export type BookingStepProps = {
  values: BookingValues;
  errors: FormErrors<BookingValues>;
  onChange: (changes: Partial<BookingValues>) => void;
};
