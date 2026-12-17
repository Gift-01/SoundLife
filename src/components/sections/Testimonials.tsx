import { Section, SectionHeading } from "@/components/layout/Section";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export function Testimonials() {
  return (
    <Section tone="muted" labelledBy="testimonials-heading">
      <SectionHeading id="testimonials-heading" title="What clients say" />
      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {testimonials.map(({ id, quote, name, role, isPlaceholder }) => (
          <li key={id}>
            <figure
              className={cn(
                "flex h-full flex-col rounded-2xl border bg-background p-7",
                isPlaceholder && "border-dashed border-muted-foreground/60",
              )}
            >
              {isPlaceholder && (
                <p className="mb-4 text-sm font-semibold text-muted-foreground">Placeholder</p>
              )}
              <blockquote className="text-xl text-pretty">{quote}</blockquote>
              <figcaption className="mt-auto pt-8">
                <span className="block font-semibold">{name}</span>
                <span className="text-muted-foreground">{role}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
