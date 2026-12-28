import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  /**
   * "stone" marks out a section. Alternate it with ivory; never use copper as a background. "ink"
   * is the dark closing section of the homepage.
   */
  tone?: "ivory" | "stone" | "ink";
  /** A hairline above the section. Needed where two ivory sections meet. */
  divider?: boolean;
  size?: React.ComponentProps<typeof Container>["size"];
  /** The id of the heading that names this section. */
  labelledBy?: string;
  id?: string;
};

export function Section({
  children,
  className,
  tone = "ivory",
  divider = tone === "ivory",
  size,
  labelledBy,
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "section-y",
        divider && "border-t",
        tone === "stone" && "surface-stone",
        tone === "ink" && "surface-charcoal bg-ink",
      )}
    >
      <Container size={size} className={className}>
        {children}
      </Container>
    </section>
  );
}

type SectionHeadingProps = {
  id: string;
  title: string;
  /** The introduction under the heading. */
  children?: React.ReactNode;
  /** A short label above the heading, such as "Inside Lifesound". */
  eyebrow?: string;
  /** "split" puts the introduction beside the heading on desktops. */
  layout?: "stacked" | "split";
  /** A link shown at the end of the heading row, such as "View all work". */
  action?: React.ReactNode;
  className?: string;
};

export function SectionHeading({
  id,
  title,
  children,
  eyebrow,
  layout = "stacked",
  action,
  className,
}: SectionHeadingProps) {
  const intro = children && (
    <p className="text-lead text-muted-foreground lg:max-w-[34rem]">{children}</p>
  );

  return (
    <div
      className={cn(
        "reveal",
        layout === "split"
          ? "grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16"
          : "flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10",
        className,
      )}
    >
      <div className="max-w-2xl">
        {eyebrow && <p className="mb-4 text-label text-muted-foreground">{eyebrow}</p>}
        <h2 id={id} className="text-h2">
          {title}
        </h2>
        {layout === "stacked" && intro && <div className="mt-5">{intro}</div>}
      </div>
      {layout === "split" && intro}
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
