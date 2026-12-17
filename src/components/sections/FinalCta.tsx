import { ButtonLink } from "@/components/layout/ButtonLink";
import { Container } from "@/components/layout/Container";

/** Closing call to action. */
export function FinalCta() {
  return (
    <section aria-labelledby="cta-heading" className="surface-stone">
      <Container className="flex flex-col gap-8 py-20 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <h2 id="cta-heading" className="text-display text-3xl sm:text-4xl">
            Tell us what you are working on.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Share the details of your song, event or space and ask for a quotation.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/booking">Book a Service</ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
