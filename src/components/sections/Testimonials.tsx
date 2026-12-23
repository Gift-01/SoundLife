import { Section, SectionHeading } from "@/components/layout/Section";
import { Badge } from "@/components/ui/badge";
import { testimonials } from "@/data/testimonials";
import { hasGenuine, showPlaceholders, visibleItems } from "@/lib/placeholders";
import { cn } from "@/lib/utils";

/**
 * Appears once two genuine testimonials exist. Placeholders show only during development, and are
 * never styled as real quotes.
 */
export function Testimonials() {
  if (!hasGenuine(testimonials, 2) && !showPlaceholders) return null;
  const items = visibleItems(testimonials);

  return (
    <Section labelledBy="testimonials-heading" divider={false}>
      <SectionHeading id="testimonials-heading" title="What Clients Say." />
      <ul className="mt-10 grid gap-x-8 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
        {items.map(({ id, quote, name, role, isPlaceholder }, index) => (
          <li
            key={id}
            className={cn(
              "reveal border-t py-8",
              index === 2 && "md:col-span-2 lg:col-span-1",
            )}
          >
            <figure
              className={cn(
                "flex h-full flex-col",
                isPlaceholder && "rounded-lg border border-dashed border-foreground/40 p-5",
              )}
            >
              {isPlaceholder ? (
                <Badge variant="outline" className="mb-4 h-auto rounded-xs border-dashed border-foreground/50 px-2.5 py-1 text-sm text-foreground">
                  Placeholder testimonial
                </Badge>
              ) : (
                <span aria-hidden="true" className="mb-5 block h-0.75 w-6 bg-copper" />
              )}
              <blockquote className={cn("text-lead", isPlaceholder && "text-muted-foreground")}>
                {isPlaceholder ? quote : <p>&ldquo;{quote}&rdquo;</p>}
              </blockquote>
              <figcaption className="mt-auto pt-6">
                <span className="block text-lg font-semibold">{name}</span>
                <span className="mt-1 block text-label text-muted-foreground">{role}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
