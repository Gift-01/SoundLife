import { PlaceholderNote } from "@/components/layout/PlaceholderNote";
import { contact, socialLinks } from "@/data/site";
import { phoneUrl, whatsappUrl } from "@/lib/contact-links";

const methods = [
  {
    label: "WhatsApp",
    value: contact.whatsapp,
    href: contact.whatsapp && whatsappUrl(contact.whatsapp),
    missing: "The WhatsApp number goes here.",
  },
  {
    label: "Phone",
    value: contact.phone,
    href: contact.phone && phoneUrl(contact.phone),
    missing: "The phone number goes here.",
  },
  {
    label: "Email",
    value: contact.email,
    href: contact.email && `mailto:${contact.email}`,
    missing: "The email address goes here.",
  },
];

const linkClass =
  "inline-flex min-h-11 items-center underline decoration-primary underline-offset-4 hover:decoration-2 sm:min-h-0";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[7rem_1fr]">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="min-w-0 break-words">{children}</dd>
    </div>
  );
}

export function ContactDetails() {
  const activeSocialLinks = socialLinks.filter((link) => link.url);

  return (
    <dl className="divide-y border-y">
      {methods.map(({ label, value, href, missing }) => (
        <Row key={label} label={label}>
          {href ? (
            <a href={href} className={linkClass}>
              {value}
            </a>
          ) : (
            <PlaceholderNote>{missing}</PlaceholderNote>
          )}
        </Row>
      ))}
      <Row label="Location">
        {contact.address && <p>{contact.address}</p>}
        <p>{contact.coverage}</p>
      </Row>
      <Row label="Social media">
        {activeSocialLinks.length > 0 ? (
          <span className="flex flex-wrap gap-x-6">
            {activeSocialLinks.map(({ label, url }) => (
              <a key={label} href={url ?? undefined} className={linkClass}>
                {label}
              </a>
            ))}
          </span>
        ) : (
          <PlaceholderNote>
            Links to {socialLinks.map(({ label }) => label).join(", ")} go here.
          </PlaceholderNote>
        )}
      </Row>
    </dl>
  );
}
