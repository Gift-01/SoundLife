import { cn } from "@/lib/utils";

type StepListProps = { steps: string[]; current: number };

export function StepList({ steps, current }: StepListProps) {
  return (
    <ol aria-label="Booking steps" className="grid grid-cols-4 gap-2">
      {steps.map((step, index) => (
        <li
          key={step}
          aria-current={index === current ? "step" : undefined}
          className={cn(
            "border-t-4 pt-3 text-sm sm:text-base",
            index <= current ? "border-primary" : "text-muted-foreground",
            index === current && "font-semibold",
          )}
        >
          {step}
          {index < current && <span className="sr-only"> (completed)</span>}
        </li>
      ))}
    </ol>
  );
}
