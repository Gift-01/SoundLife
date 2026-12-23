import { ButtonLink } from "@/components/layout/ButtonLink";
import { Container } from "@/components/layout/Container";
import { primaryAction } from "@/data/site";

/** Closing call to action: one message, the booking action and a way to ask first. */
export function FinalCta() {
  return (
    <section aria-labelledby="cta-heading" className="surface-stone">
      <Container className="section-y">
        <div className="reveal max-w-[44rem]">
          <h2 id="cta-heading" className="text-h2">
            Tell Us What You&apos;re Working On.
          </h2>
          <p className="mt-5 text-lead text-muted-foreground">
            Share the details of your song, event or space, and let us help you find the right
            audio solution.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={primaryAction.href}>{primaryAction.label}</ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Contact Us
            </ButtonLink>
          </div>
          <p className="mt-6 text-[0.9375rem] text-pretty text-muted-foreground">
            Fixed-price mixing and mastering packages can be booked directly. Live sound, recording
            and installations start with an enquiry and a written quote.
          </p>
        </div>
      </Container>
    </section>
  );
}
