import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { CopyrightYear } from "@/components/layout/CopyrightYear";
import { Logo } from "@/components/layout/Logo";
import { services } from "@/data/services";
import { contact, mainNavigation, policyNavigation, site, socialLinks } from "@/data/site";
import { phoneUrl } from "@/lib/contact-links";

const contactLinks = [
  contact.email && { label: contact.email, href: `mailto:${contact.email}` },
  contact.phone && { label: contact.phone, href: phoneUrl(contact.phone) },
  ...socialLinks.map(({ label, url }) => url && { label, href: url }),
].filter((link) => !!link);

const columns = [
  {
    heading: "Explore",
    links: [...mainNavigation, { label: "Frequently Asked Questions", href: "/faq" }],
  },
  {
    heading: "Services",
    links: services.map(({ id, title }) => ({ label: title, href: `/services#${id}` })),
  },
  {
    heading: "Contact",
    links: [
      ...contactLinks,
      { label: "Send a message", href: "/contact" },
      { label: "Book a Service", href: "/booking" },
    ],
  },
  { heading: "Policies", links: policyNavigation },
];

export function Footer() {
  return (
    <footer className="surface-charcoal">
      <Container className="pt-20 pb-10 sm:pt-24">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_3fr] lg:gap-20">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-muted-foreground">
              Professional audio production and sound solutions. {contact.coverage}
            </p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {columns.map(({ heading, links }) => (
              <nav key={heading} aria-label={heading}>
                <h2 className="font-semibold">{heading}</h2>
                <ul className="mt-3">
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="inline-block py-2 text-primary decoration-1 underline-offset-4 hover:underline"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <p className="mt-20 border-t pt-8 text-sm text-muted-foreground">
          © <CopyrightYear /> {site.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
