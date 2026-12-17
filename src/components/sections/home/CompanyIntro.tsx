import { Section } from "@/components/layout/Section";
import { TextLink } from "@/components/layout/TextLink";

export function CompanyIntro() {
  return (
    <Section labelledBy="intro-heading" className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
      <h2 id="intro-heading" className="text-display text-3xl sm:text-4xl lg:text-5xl">
        From a single vocal to a full room, we make it sound right.
      </h2>
      <div className="text-lg">
        <p className="text-pretty text-muted-foreground">
          Lifesound Productions is a professional audio production and sound solutions company. We
          work with recording artists, churches, labels, event organisers, production companies and
          corporate teams, in Nigeria and internationally.
        </p>
        <TextLink href="/about" className="mt-6">
          About the company
        </TextLink>
      </div>
    </Section>
  );
}
