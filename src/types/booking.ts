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
  timeline: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
};

export type FormErrors<Values> = Partial<Record<keyof Values, string>>;

export type BookingStepProps = {
  values: BookingValues;
  errors: FormErrors<BookingValues>;
  onChange: (changes: Partial<BookingValues>) => void;
};
