import Link from "next/link";

import { ButtonLink } from "@/components/layout/ButtonLink";
import { Container } from "@/components/layout/Container";
import { CopyrightYear } from "@/components/layout/CopyrightYear";
import { Logo } from "@/components/layout/Logo";
import { services } from "@/data/services";
import { contact, mainNavigation, policyNavigation, site, socialLinks } from "@/data/site";
import { phoneUrl, whatsappUrl } from "@/lib/contact-links";
import { showPlaceholders } from "@/lib/placeholders";

const linkClass =
  "inline-flex min-h-11 items-center decoration-1 underline-offset-4 transition-colors hover:text-primary hover:underline sm:min-h-8";

const linkColumns = [
  {
    heading: "Navigation",
    links: [...mainNavigation, { label: "FAQ", href: "/faq" }],
    className: "lg:col-span-2",
  },
  {
    heading: "Services",
    links: services.map(({ id, shortTitle }) => ({ label: shortTitle, href: `/services#${id}` })),
    className: "lg:col-span-3",
  },
];

/** Details that are not confirmed yet are marked when running the site locally, and left out otherwise. */
const contactRows = [
  { label: "Email", value: contact.email, href: contact.email && `mailto:${contact.email}` },
  { label: "Phone", value: contact.phone, href: contact.phone && phoneUrl(contact.phone) },
  { label: "WhatsApp", value: contact.whatsapp, href: contact.whatsapp && whatsappUrl(contact.whatsapp) },
  { label: "Location", value: contact.address ?? contact.coverage, href: null },
].filter(({ value }) => value || showPlaceholders);

const visibleSocialLinks = socialLinks.filter(({ url }) => url || showPlaceholders);

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="text-label text-muted-foreground">{children}</h2>;
}

export function Footer() {
  return (
    <footer className="surface-charcoal border-t">
      <Container className="pt-16 pb-8 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-12">
          <div className="col-span-2 md:col-span-1 lg:col-span-4">
            <Logo className="h-12" />
            <p className="mt-5 max-w-xs text-[0.9375rem] text-pretty text-muted-foreground">
              {site.summary}
            </p>
            {visibleSocialLinks.length > 0 && (
              <ul aria-label="Social media" className="mt-5 flex flex-wrap gap-x-6 text-[0.9375rem]">
                {visibleSocialLinks.map(({ label, url }) => (
                  <li key={label}>
                    {url ? (
                      <a href={url} target="_blank" rel="noreferrer" className={linkClass}>
                        {label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <span className="inline-flex min-h-8 items-center text-muted-foreground">
                        {label} (placeholder)
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {linkColumns.map(({ heading, links, className }) => (
            <nav key={heading} aria-label={heading} className={className}>
              <ColumnHeading>{heading}</ColumnHeading>
              <ul className="mt-3 grid gap-1 text-[0.9375rem]">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href} className={linkClass}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 md:col-span-1 lg:col-span-3">
            <ColumnHeading>Contact</ColumnHeading>
            <dl className="mt-4 grid gap-3 text-[0.9375rem]">
              {contactRows.map(({ label, value, href }) => (
                <div key={label}>
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd>
                    {href ? (
                      <a href={href} className="break-words underline-offset-4 hover:text-primary hover:underline">
                        {value}
                      </a>
                    ) : (
                      (value ?? "Placeholder: to be supplied")
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <ButtonLink href="/contact" variant="outline" size="sm" className="mt-6">
              Send an enquiry
            </ButtonLink>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t pt-6 text-sm text-muted-foreground xl:flex-row xl:items-center xl:justify-between">
          <p className="shrink-0">
            © <CopyrightYear /> {site.name}. All rights reserved.
          </p>
          <nav aria-label="Policies">
            <ul className="flex flex-wrap gap-x-6">
              {policyNavigation.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
