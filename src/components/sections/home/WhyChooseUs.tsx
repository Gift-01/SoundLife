import { Section } from "@/components/layout/Section";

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

/** Editorial list beside a heading that stays in view on desktops. Copy awaits approval. */
export function WhyChooseUs() {
  return (
    <Section labelledBy="why-heading" className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
      <div className="lg:col-span-4">
        <div className="reveal lg:sticky lg:top-30">
          <h2 id="why-heading" className="text-h2">
            Why Choose Lifesound Productions?
          </h2>
          <p className="mt-5 text-lead text-muted-foreground">
            What you can expect on every project, in the studio, on stage or on site.
          </p>
        </div>
      </div>
      <ol className="grid gap-x-10 md:grid-cols-2 lg:col-span-8">
        {reasons.map(({ title, text }, index) => (
          <li key={title} className="reveal border-t py-6 md:py-8">
            <span aria-hidden="true" className="text-label text-primary">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-h4">{title}</h3>
            <p className="mt-2 text-pretty text-muted-foreground">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
