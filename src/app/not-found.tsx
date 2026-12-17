import { ButtonLink } from "@/components/layout/ButtonLink";
import { Section } from "@/components/layout/Section";

export default function NotFound() {
  return (
    <Section className="py-12">
      <h1 className="text-display text-4xl sm:text-6xl">This page does not exist.</h1>
      <p className="mt-5 text-lg text-muted-foreground">
        The link may be old, or the address may have a typing mistake.
      </p>
      <ButtonLink href="/" className="mt-8">
        Go to the homepage
      </ButtonLink>
    </Section>
  );
}
