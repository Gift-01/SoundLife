import { useId } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { policies } from "@/data/policies";

type TermsCheckboxProps = {
  isChecked: boolean;
  error?: string;
  onChange: (isChecked: boolean) => void;
};

const { terms, refunds } = policies;

export function TermsCheckbox({ isChecked, error, onChange }: TermsCheckboxProps) {
  const errorId = useId();

  return (
    <div>
      <p>
        Please read the{" "}
        {[terms, refunds].map(({ path, title }, index) => (
          <span key={path}>
            {index > 0 && " and the "}
            {/* A new tab keeps the answers on this page. */}
            <a href={path} target="_blank" className="font-semibold underline underline-offset-4">
              {title}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </span>
        ))}
        .
      </p>
      <label className="mt-2 flex min-h-11 cursor-pointer items-center gap-3">
        <Checkbox
          className="size-5"
          checked={isChecked}
          onCheckedChange={(checked) => onChange(checked)}
          aria-required="true"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />
        I have read and accept both.
      </label>
      {error && (
        <p id={errorId} className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
