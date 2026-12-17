import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { CopyrightYear } from "@/components/layout/CopyrightYear";
import { Logo } from "@/components/layout/Logo";
import { services } from "@/data/services";
import { contact, mainNavigation, policyNavigation, site, socialLinks } from "@/data/site";

const contactLinks = [
  contact.email && { label: contact.email, href: `mailto:${contact.email}` },
  contact.phone && { label: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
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
    <footer className="dark border-t bg-background text-foreground">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_3fr]">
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
                        className="block py-2 text-muted-foreground hover:text-foreground"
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
        <p className="mt-14 border-t pt-6 text-sm text-muted-foreground">
          © <CopyrightYear /> {site.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
