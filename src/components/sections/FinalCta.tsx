import { ButtonLink } from "@/components/layout/ButtonLink";
import { Container } from "@/components/layout/Container";

/** Closing call to action, on sky blue so it stands apart from the footer. */
export function FinalCta() {
  return (
    <section aria-labelledby="cta-heading" className="bg-primary text-primary-foreground">
      <Container className="flex flex-col gap-8 py-16 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 id="cta-heading" className="text-display text-4xl sm:text-5xl lg:text-6xl">
            Tell us what you are working on.
          </h2>
          <p className="mt-5 text-lg">
            Share the details of your song, event or space and ask for a quotation.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink
            href="/booking"
            className="bg-foreground text-background hover:bg-foreground/85"
          >
            Book a Service
          </ButtonLink>
          <ButtonLink
            href="/contact"
            variant="outline"
            className="border-foreground bg-transparent hover:bg-foreground/10"
          >
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
