import type { SiteImage } from "@/types/content";

/** Values set to null are not confirmed yet. The site shows a labelled placeholder for them. */
type ContactDetails = {
  email: string | null;
  /** International format, such as "+234 800 000 0000". */
  phone: string | null;
  whatsapp: string | null;
  address: string | null;
  coverage: string;
};

export const site = {
  name: "Lifesound Productions",
  statement: "Sound that moves. Engineering that delivers.",
  /** The short description used in the hero and the footer. */
  summary:
    "Professional audio production and sound engineering for music, live events, churches and organisations.",
  description:
    "Professional audio production, music mixing, mastering, live sound reinforcement, recording and audio systems solutions for artists, churches, organisations and production companies in Nigeria and internationally.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const contact: ContactDetails = {
  email: null,
  phone: null,
  whatsapp: null,
  address: null,
  coverage: "Serving clients in Nigeria and internationally.",
};

export const socialLinks: { label: string; url: string | null }[] = [
  { label: "Instagram", url: null },
  { label: "YouTube", url: null },
  { label: "Facebook", url: null },
];

/** Put photographs in public/images and describe them here to use them. */
export const siteImages: Record<"hero" | "about" | "founder", SiteImage | null> = {
  hero: null,
  about: null,
  founder: null,
};

/** The main call to action. An enquiry, never a confirmed booking. */
export const primaryAction = { label: "Start a Project", href: "/booking" };

export const mainNavigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export const policyNavigation = [
  { label: "Terms and Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Refunds and Cancellations", href: "/refund-policy" },
  { label: "Revision Policy", href: "/revision-policy" },
  { label: "Project Delivery Policy", href: "/delivery-policy" },
];
