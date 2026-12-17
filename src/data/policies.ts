import type { Policy } from "@/types/content";

/** Outlines only. These are not legal terms: replace each "covers" note with approved text. */
export const policies: Record<"terms" | "privacy" | "refunds", Policy> = {
  terms: {
    path: "/terms",
    title: "Terms and Conditions",
    summary: "The terms that apply when you work with Lifesound Productions.",
    approved: false,
    sections: [
      { heading: "Services", covers: "what is provided and how the scope of work is agreed." },
      { heading: "Client responsibilities", covers: "materials, information and access to supply." },
      { heading: "Fees and payment", covers: "how fees are quoted, invoiced and paid." },
      { heading: "Delivery and revisions", covers: "how work is delivered and changes are handled." },
      { heading: "Rights and ownership", covers: "ownership of recordings, sessions and masters." },
      { heading: "Liability", covers: "limits of responsibility, as advised by a lawyer." },
    ],
  },
  privacy: {
    path: "/privacy",
    title: "Privacy Policy",
    summary: "How Lifesound Productions handles personal information.",
    approved: false,
    sections: [
      { heading: "Information collected", covers: "what is collected and why." },
      { heading: "How it is used", covers: "the purposes for which information is used." },
      { heading: "Audio files", covers: "how client recordings are handled and stored." },
      { heading: "Sharing", covers: "whether information is shared, and with whom." },
      { heading: "Your rights", covers: "how to ask for access, correction or deletion." },
    ],
  },
  refunds: {
    path: "/refund-policy",
    title: "Refund and Cancellation Policy",
    summary: "What happens if a project or booking is cancelled.",
    approved: false,
    sections: [
      { heading: "Cancelling a booking", covers: "how to cancel and how much notice is needed." },
      { heading: "Rescheduling", covers: "how event and session dates can be moved." },
      { heading: "Refunds", covers: "when a refund applies and how it is calculated." },
      { heading: "Work in progress", covers: "how cancelled projects already started are treated." },
    ],
  },
};
