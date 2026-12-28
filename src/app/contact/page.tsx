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
      <Section className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-x-16">
        <section aria-labelledby="details-heading" className="lg:col-span-5">
          <h2 id="details-heading" className="mb-8 text-h3">
            Contact details
          </h2>
          <ContactDetails />
        </section>
        <section aria-labelledby="message-heading" className="lg:col-span-7">
          <h2 id="message-heading" className="mb-8 text-h3">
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
