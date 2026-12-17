import { getPackage } from "@/data/pricing";
import { canBookInstantly, MAX_UNITS, parseUnits } from "@/lib/quote";
import type { BookingValues, FormErrors } from "@/types/booking";

export type ContactValues = { fullName: string; email: string; message: string };

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
const isPhone = (value: string) =>
  /^[+\d\s().-]+$/.test(value.trim()) && value.replace(/\D/g, "").length >= 7;

/** Today's date where the visitor is, in the same format as a date input. */
const today = () => new Date().toLocaleDateString("en-CA");

const splitLines = (value: string) =>
  value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

const isWebAddress = (value: string) => {
  const url = URL.canParse(value) ? new URL(value) : null;
  return url !== null && ["http:", "https:"].includes(url.protocol) && url.hostname.includes(".");
};

const PHONE_ERROR = "Enter a phone number with at least 7 digits.";
const EMAIL_ERROR = "Enter an email address, such as name@example.com.";

export function validateContact(values: ContactValues) {
  const errors: FormErrors<ContactValues> = {};
  if (!values.fullName.trim()) errors.fullName = "Enter your full name.";
  if (!isEmail(values.email)) errors.email = EMAIL_ERROR;
  if (values.message.trim().length < 10) {
    errors.message = "Write a message of at least 10 characters.";
  }
  return errors;
}

export function validateService(values: BookingValues) {
  const errors: FormErrors<BookingValues> = {};
  const selected = getPackage(values.packageId);

  if (!values.serviceId) errors.serviceId = "Choose a service.";
  if (values.path === "instant") {
    if (!selected || !canBookInstantly(selected)) {
      errors.packageId = "Choose a fixed-price package to book instantly.";
    } else if (selected.price[values.currency] === null) {
      errors.currency = "This package has no price in that currency. Choose the other one.";
    }
  }
  if (selected?.unit && parseUnits(values.units) === null) {
    errors.units = `Enter a whole number from 1 to ${MAX_UNITS}.`;
  }
  return errors;
}

export function validateProject(values: BookingValues) {
  const errors: FormErrors<BookingValues> = {};
  if (values.description.trim().length < 20) {
    errors.description = "Describe your project in at least 20 characters.";
  }
  if (values.path === "instant" && !values.preferredDate) {
    errors.preferredDate = "Choose a preferred completion date.";
  } else if (values.preferredDate && values.preferredDate < today()) {
    errors.preferredDate = "Choose a date that has not passed.";
  }
  if (!splitLines(values.referenceLinks).every(isWebAddress)) {
    errors.referenceLinks = "Put one full link on each line, starting with https://.";
  }
  return errors;
}

export function validateDetails(values: BookingValues) {
  const errors: FormErrors<BookingValues> = {};
  if (!values.fullName.trim()) errors.fullName = "Enter your full name.";
  if (!isEmail(values.email)) errors.email = EMAIL_ERROR;
  if (!isPhone(values.phone)) errors.phone = PHONE_ERROR;
  if (values.whatsapp.trim() && !isPhone(values.whatsapp)) errors.whatsapp = PHONE_ERROR;
  if (!values.country.trim()) errors.country = "Enter your country.";
  return errors;
}

export function validateReview(values: BookingValues) {
  const errors: FormErrors<BookingValues> = {};
  if (values.path === "instant" && !values.hasAcceptedTerms) {
    errors.hasAcceptedTerms = "Accept the terms to continue.";
  }
  return errors;
}
