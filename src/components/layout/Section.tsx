import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  /** "stone" marks out one section of a page. Use it sparingly. */
  tone?: "ivory" | "stone";
  /** The id of the heading that names this section. */
  labelledBy?: string;
};

export function Section({ children, className, tone = "ivory", labelledBy }: SectionProps) {
  return (
    <section
      aria-labelledby={labelledBy}
      className={cn("border-t py-20 sm:py-28", tone === "stone" && "surface-stone")}
    >
      <Container className={className}>{children}</Container>
    </section>
  );
}

type SectionHeadingProps = { id: string; title: string; children?: React.ReactNode };

export function SectionHeading({ id, title, children }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <h2 id={id} className="text-display text-3xl sm:text-4xl">
        {title}
      </h2>
      {children && <p className="mt-5 text-lg text-pretty text-muted-foreground">{children}</p>}
    </div>
  );
}
