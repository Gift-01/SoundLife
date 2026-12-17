import { Section } from "@/components/layout/Section";
import { TextLink } from "@/components/layout/TextLink";

export function CompanyIntro() {
  return (
    <Section labelledBy="intro-heading" className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
      <h2 id="intro-heading" className="text-display text-3xl sm:text-4xl">
        From a single vocal to a full room, we make it sound right.
      </h2>
      <div className="text-lg">
        <p className="text-pretty text-muted-foreground">
          Lifesound Productions is a professional audio production and sound solutions company. We
          mix and master music, engineer live sound, record performances in multitrack, and plan and
          set up audio systems. Our clients are artists, churches, worship teams, music directors,
          labels, event organisers and organisations in Nigeria and internationally.
        </p>
        <TextLink href="/about" className="mt-6">
          About the company
        </TextLink>
      </div>
    </Section>
  );
}
