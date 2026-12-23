import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { CopyrightYear } from "@/components/layout/CopyrightYear";
import { Logo } from "@/components/layout/Logo";
import { PlaceholderNote } from "@/components/layout/PlaceholderNote";
import { services } from "@/data/services";
import { contact, mainNavigation, policyNavigation, site, socialLinks } from "@/data/site";
import { phoneUrl, whatsappUrl } from "@/lib/contact-links";
import { showPlaceholders } from "@/lib/placeholders";

type FooterLink = { label: string; href: string; external?: boolean };

/** Contact details and social pages that are not confirmed yet are left out. */
const contactLinks: FooterLink[] = [
  contact.email && { label: contact.email, href: `mailto:${contact.email}` },
  contact.phone && { label: contact.phone, href: phoneUrl(contact.phone) },
  contact.whatsapp && { label: "WhatsApp", href: whatsappUrl(contact.whatsapp), external: true },
  ...socialLinks.map(({ label, url }) => url && { label, href: url, external: true }),
].filter((link): link is FooterLink => !!link);

const missingContactDetails = [
  !contact.email && "email",
  !contact.phone && "phone",
  !contact.whatsapp && "WhatsApp",
  !contact.address && "address",
  socialLinks.some(({ url }) => !url) && "social media links",
].filter(Boolean);

const columns: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Navigate",
    links: [...mainNavigation, { label: "FAQ", href: "/faq" }],
  },
  {
    heading: "Services",
    links: services.map(({ id, title }) => ({ label: title, href: `/services#${id}` })),
  },
  {
    heading: "Contact",
    links: [...contactLinks, { label: "Send a message", href: "/contact" }],
  },
];

const linkClass =
  "inline-flex min-h-11 items-center py-1 decoration-1 underline-offset-4 transition-colors hover:text-primary hover:underline sm:min-h-0 sm:py-1.5";

export function Footer() {
  return (
    <footer className="surface-charcoal">
      <Container className="pt-18 pb-10 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-[4fr_8fr] lg:gap-10">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-pretty text-muted-foreground">{site.summary}</p>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">{contact.coverage}</p>
            {contact.address && (
              <address className="mt-3 max-w-xs text-sm text-muted-foreground not-italic">
                {contact.address}
              </address>
            )}
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3">
            {columns.map(({ heading, links }) => (
              <nav
                key={heading}
                aria-label={heading}
                className={heading === "Contact" ? "col-span-2 md:col-span-1" : undefined}
              >
                <span aria-hidden="true" className="block h-0.5 w-6 bg-copper" />
                <h2 className="mt-4 text-label text-muted-foreground">{heading}</h2>
                <ul className="mt-4">
                  {links.map(({ label, href, external }) => (
                    <li key={label}>
                      {external ? (
                        <a href={href} target="_blank" rel="noreferrer" className={linkClass}>
                          {label}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <Link href={href} className={linkClass}>
                          {label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
                {heading === "Contact" && showPlaceholders && missingContactDetails.length > 0 && (
                  <PlaceholderNote className="mt-4 max-w-xs border-muted-foreground/40">
                    To be added in data/site.ts: {missingContactDetails.join(", ")}, and business
                    information (registered name and hours).
                  </PlaceholderNote>
                )}
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-18 flex flex-col gap-6 border-t pt-8 text-sm text-muted-foreground lg:flex-row lg:items-start lg:justify-between">
          <nav aria-label="Policies">
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {policyNavigation.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="shrink-0 lg:py-1.5">
            © <CopyrightYear /> {site.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
