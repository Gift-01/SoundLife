import { ButtonLink } from "@/components/layout/ButtonLink";
import { Container } from "@/components/layout/Container";
import { primaryAction } from "@/data/site";

type FinalCtaProps = {
  /**
   * "compact" is a single line and the booking button, for pages such as About where the full
   * closing section would repeat the homepage.
   */
  variant?: "full" | "compact";
  /** The compact variant's message. */
  message?: string;
};

/** Closing call to action: one message, the booking action and a way to ask first. */
export function FinalCta({ variant = "full", message }: FinalCtaProps) {
  if (variant === "compact") {
    return (
      <section aria-labelledby="cta-heading" className="surface-silver">
        <Container className="reveal flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between md:gap-10 md:py-16">
          <h2 id="cta-heading" className="max-w-[36rem] text-h3">
            {message ?? "Have a project in mind? Tell us about it."}
          </h2>
          <ButtonLink href={primaryAction.href} className="shrink-0 self-start md:self-auto">
            {primaryAction.label}
          </ButtonLink>
        </Container>
      </section>
    );
  }

  return (
    <section aria-labelledby="cta-heading" className="surface-silver">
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
