import { Section } from "@/components/layout/Section";

/**
 * The six differentiators the PRD lists. Each is tied to something a visitor can check on the
 * site (deliverables, turnarounds, the revision policy) rather than an unverified claim.
 */
const reasons = [
  {
    title: "Professional engineering experience",
    text: "Mixing, live sound, multitrack recording and system installation from one company, so studio and live work can be planned together.",
  },
  {
    title: "Attention to detail",
    text: "We listen for the small things: a harsh syllable, a masked bass note, a dead spot in the room.",
  },
  {
    title: "Quality-focused production",
    text: "Finished songs arrive as a Master Pack: WAV copies for distribution, MP3s and standard stems, ready for release and later use.",
  },
  {
    title: "Reliable project delivery",
    text: "Mixing packages have published turnarounds. Everything else gets a written quote with its timeline before work starts.",
  },
  {
    title: "Technical expertise",
    text: "From gain structure to system tuning, decisions are made for a reason we can explain.",
  },
  {
    title: "Client-focused service",
    text: "Send MP3 or WAV files with your first enquiry, and ask for changes under a published revision policy.",
  },
];

/** Editorial list beside a heading that stays in view on desktops. */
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
      <ul className="grid gap-x-10 md:grid-cols-2 lg:col-span-8">
        {reasons.map(({ title, text }) => (
          <li key={title} className="reveal border-t py-6 md:py-8">
            <h3 className="text-h4">{title}</h3>
            <p className="mt-2 text-pretty text-muted-foreground">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
