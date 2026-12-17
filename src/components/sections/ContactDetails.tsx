import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { PlaceholderNote } from "@/components/layout/PlaceholderNote";
import { contact, socialLinks } from "@/data/site";

const digits = (value: string) => value.replace(/\D/g, "");

const methods = [
  {
    label: "WhatsApp",
    Icon: MessageCircle,
    value: contact.whatsapp,
    href: contact.whatsapp && `https://wa.me/${digits(contact.whatsapp)}`,
    missing: "The WhatsApp number goes here.",
  },
  {
    label: "Phone",
    Icon: Phone,
    value: contact.phone,
    href: contact.phone && `tel:+${digits(contact.phone)}`,
    missing: "The phone number goes here.",
  },
  {
    label: "Email",
    Icon: Mail,
    value: contact.email,
    href: contact.email && `mailto:${contact.email}`,
    missing: "The email address goes here.",
  },
];

export function ContactDetails() {
  const activeSocialLinks = socialLinks.filter((link) => link.url);

  return (
    <dl className="grid gap-8">
      {methods.map(({ label, Icon, value, href, missing }) => (
        <div key={label}>
          <dt className="flex items-center gap-3 text-lg font-semibold">
            <Icon aria-hidden="true" className="size-5" />
            {label}
          </dt>
          <dd className="mt-2">
            {href ? (
              <a href={href} className="inline-block py-2 text-lg underline underline-offset-4">
                {value}
              </a>
            ) : (
              <PlaceholderNote>{missing}</PlaceholderNote>
            )}
          </dd>
        </div>
      ))}
      <div>
        <dt className="flex items-center gap-3 text-lg font-semibold">
          <MapPin aria-hidden="true" className="size-5" />
          Location
        </dt>
        <dd className="mt-2">
          {contact.address && <p>{contact.address}</p>}
          <p className="text-muted-foreground">{contact.coverage}</p>
        </dd>
      </div>
      <div>
        <dt className="flex items-center gap-3 text-lg font-semibold">
          <ExternalLink aria-hidden="true" className="size-5" />
          Social media
        </dt>
        <dd className="mt-2 flex flex-wrap gap-x-6">
          {activeSocialLinks.map(({ label, url }) => (
            <a
              key={label}
              href={url ?? undefined}
              className="inline-block py-2 underline underline-offset-4"
            >
              {label}
            </a>
          ))}
          {activeSocialLinks.length === 0 && (
            <PlaceholderNote className="w-full">
              Links to {socialLinks.map(({ label }) => label).join(", ")} go here.
            </PlaceholderNote>
          )}
        </dd>
      </div>
    </dl>
  );
}
