import { MessageCircle } from "lucide-react";

import { contact, site } from "@/data/site";
import { whatsappUrl } from "@/lib/contact-links";

/** Stays in the corner of every page. Appears once a WhatsApp number is set in data/site.ts. */
export function WhatsAppButton() {
  if (!contact.whatsapp) return null;

  return (
    <a
      href={whatsappUrl(contact.whatsapp)}
      target="_blank"
      rel="noreferrer"
      aria-label={`Message ${site.name} on WhatsApp (opens in a new tab)`}
      className="fixed right-4 bottom-4 z-30 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md hover:bg-primary/85 sm:right-6 sm:bottom-6"
    >
      <MessageCircle aria-hidden="true" className="size-7" />
    </a>
  );
}
