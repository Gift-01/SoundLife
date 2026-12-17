import { ContactForm } from "@/components/forms/ContactForm";
import { Section } from "@/components/layout/Section";
import { TextLink } from "@/components/layout/TextLink";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { PageHeader } from "@/components/sections/PageHeader";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Contact Lifesound Productions about mixing, live sound, recording or audio systems.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Talk to us">
        Ask a question, or use the booking form if you already know what you need.
      </PageHeader>
      <Section className="grid gap-16 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <section aria-labelledby="details-heading">
          <h2 id="details-heading" className="text-display mb-8 text-2xl sm:text-3xl">
            Contact details
          </h2>
          <ContactDetails />
        </section>
        <section aria-labelledby="message-heading">
          <h2 id="message-heading" className="text-display mb-8 text-2xl sm:text-3xl">
            Send a message
          </h2>
          <ContactForm />
          <TextLink href="/booking" className="mt-8">
            Go to the booking form
          </TextLink>
        </section>
      </Section>
    </>
  );
}
