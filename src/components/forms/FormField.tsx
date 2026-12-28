import { useId } from "react";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type ControlProps = {
  id: string;
  required: boolean;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
};

type FormFieldProps = {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: (control: ControlProps) => React.ReactNode;
};

/** Connects a label, hint and error message to one form control. */
export function FormField(props: FormFieldProps) {
  const { label, hint, error, required = true, className, children } = props;
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("grid content-start gap-2", className)}>
      <Label htmlFor={id} className="text-base">
        {label}
        {!required && <span className="font-normal text-muted-foreground">(optional)</span>}
      </Label>
      {hint && (
        <p id={hintId} className="text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      {children({
        id,
        required,
        "aria-invalid": Boolean(error),
        "aria-describedby": describedBy,
      })}
      {error && (
        <p id={errorId} className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

/** Larger than the shadcn/ui defaults for comfortable touch targets, and white on the off-white page. */
export const inputSize = "h-12 bg-card px-3 text-base md:text-base";
export const selectSize = "w-full *:[select]:h-12 *:[select]:bg-card *:[select]:px-3 *:[select]:text-base";
export const textareaSize = "min-h-32 bg-card px-3 py-3 text-base md:text-base";

/** Call after setting errors. Waits for React to render them, then moves focus. */
export function focusFirstError(form: HTMLFormElement | null) {
  requestAnimationFrame(() => form?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
}
