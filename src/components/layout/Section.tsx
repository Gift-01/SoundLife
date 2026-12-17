import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  /** "dark" uses the charcoal theme; "muted" uses a light grey background. */
  tone?: "light" | "muted" | "dark";
  /** The id of the heading that names this section. */
  labelledBy?: string;
};

export function Section({ children, className, tone = "light", labelledBy }: SectionProps) {
  return (
    <section
      aria-labelledby={labelledBy}
      className={cn(
        "bg-background py-16 text-foreground sm:py-24",
        tone === "dark" && "dark",
        tone === "muted" && "bg-muted",
      )}
    >
      <Container className={className}>{children}</Container>
    </section>
  );
}

type SectionHeadingProps = { id: string; title: string; children?: React.ReactNode };

export function SectionHeading({ id, title, children }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <h2 id={id} className="text-display text-3xl sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {children && <p className="mt-5 text-lg text-pretty text-muted-foreground">{children}</p>}
    </div>
  );
}
