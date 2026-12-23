import { cn } from "@/lib/utils";

/** Marks content that Lifesound Productions still has to supply or approve. */
export function PlaceholderNote({ className, children, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "rounded-md border border-dashed border-muted-foreground/60 px-3 py-2 text-sm text-muted-foreground",
        className,
      )}
      {...props}
    >
      <strong className="font-semibold text-foreground">Placeholder.</strong> {children}
    </p>
  );
}
