import { Section, SectionHeading } from "@/components/layout/Section";

const reasons = [
  {
    title: "Professional engineering experience",
    text: "Studio, stage and installation work handled by people who do it as a profession.",
  },
  {
    title: "Attention to detail",
    text: "We listen for the small things: a harsh syllable, a masked bass note, a dead spot in the room.",
  },
  {
    title: "Quality-focused production",
    text: "The aim is always a result that holds up wherever it is heard.",
  },
  {
    title: "Reliable project delivery",
    text: "A clear scope and timeline, so you know what to expect and when.",
  },
  {
    title: "Technical expertise",
    text: "From gain structure to system tuning, decisions are made for a reason we can explain.",
  },
  {
    title: "Client-focused service",
    text: "Your song, event or building sets the brief. We fit the work around it.",
  },
];

export function WhyChooseUs() {
  return (
    <Section
      tone="stone"
      labelledBy="why-heading"
      className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20"
    >
      <SectionHeading id="why-heading" title="Why choose Lifesound Productions?" />
      <dl className="grid gap-x-10 sm:grid-cols-2">
        {reasons.map(({ title, text }) => (
          <div key={title} className="border-t border-foreground/15 py-6">
            <dt className="text-lg font-semibold">{title}</dt>
            <dd className="mt-2 text-pretty text-muted-foreground">{text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
