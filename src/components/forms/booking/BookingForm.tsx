"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

import { DetailsStep } from "@/components/forms/booking/DetailsStep";
import { ProjectStep } from "@/components/forms/booking/ProjectStep";
import { ReviewStep } from "@/components/forms/booking/ReviewStep";
import { ServiceStep } from "@/components/forms/booking/ServiceStep";
import { StepList } from "@/components/forms/booking/StepList";
import { focusFirstError } from "@/components/forms/FormField";
import { FormSuccess } from "@/components/forms/FormSuccess";
import { Button } from "@/components/ui/button";
import { emptySelection, readSelection, type QuoteSelection } from "@/lib/booking-params";
import { validateDetails, validateProject, validateService } from "@/lib/validation";
import type { BookingValues, FormErrors } from "@/types/booking";

const steps = ["Service", "Project", "Your details", "Review"];
const validators = [validateService, validateProject, validateDetails];
const REVIEW_STEP = steps.length - 1;

const createValues = (selection: QuoteSelection): BookingValues => ({
  ...selection,
  path: "quotation",
  description: "",
  timeline: "",
  fullName: "",
  email: "",
  phone: "",
  location: "",
});

/** Starts a fresh form whenever the visitor arrives with a different selection. */
export function BookingForm() {
  const searchParams = useSearchParams();
  const selection = readSelection(new URLSearchParams(searchParams.toString()));
  return <BookingSteps key={searchParams.toString()} initialSelection={selection} />;
}

function BookingSteps({ initialSelection }: { initialSelection: QuoteSelection }) {
  const [values, setValues] = useState(() => createValues(initialSelection));
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<FormErrors<BookingValues>>({});
  const [step, setStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const focusedStepRef = useRef(0);

  // Move focus to the new step's heading, but not when the page first loads.
  useEffect(() => {
    if (focusedStepRef.current === step) return;
    focusedStepRef.current = step;
    headingRef.current?.focus();
  }, [step]);

  function update(changes: Partial<BookingValues>) {
    setValues((current) => ({ ...current, ...changes }));
    const cleared = Object.fromEntries(Object.keys(changes).map((name) => [name, undefined]));
    setErrors((current) => ({ ...current, ...cleared }));
    // Files only apply to services that accept audio, so they do not follow a change of service.
    if ("serviceId" in changes) setFiles([]);
  }

  function goToStep(next: number) {
    setErrors({});
    setStep(next);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === REVIEW_STEP) return setIsComplete(true);

    const found = validators[step](values);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      focusFirstError(event.currentTarget);
    } else {
      goToStep(step + 1);
    }
  }

  function reset() {
    setValues(createValues(emptySelection));
    setFiles([]);
    setStep(0);
    setIsComplete(false);
  }

  if (isComplete) {
    return (
      <FormSuccess
        title={values.path === "instant" ? "Your booking is complete" : "Your enquiry is complete"}
        resetLabel="Start again"
        onReset={reset}
      />
    );
  }

  const stepProps = { values, errors, onChange: update };
  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form noValidate onSubmit={handleSubmit}>
      <StepList steps={steps} current={step} />
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="text-display mt-10 mb-8 scroll-mt-28 text-3xl outline-none"
      >
        {step === REVIEW_STEP ? "Check your enquiry" : steps[step]}
      </h2>
      {errorCount > 0 && (
        <p
          role="alert"
          className="mb-8 rounded-xl border border-destructive p-4 font-medium text-destructive"
        >
          {errorCount === 1 ? "1 field needs" : `${errorCount} fields need`} your attention before
          you continue.
        </p>
      )}

      {step === 0 && <ServiceStep {...stepProps} />}
      {step === 1 && <ProjectStep {...stepProps} files={files} onFilesChange={setFiles} />}
      {step === 2 && <DetailsStep {...stepProps} />}
      {step === REVIEW_STEP && <ReviewStep values={values} files={files} onEdit={goToStep} />}

      {step === REVIEW_STEP && (
        <p className="mt-8 text-muted-foreground">
          This form is a demonstration. Finishing it does not send anything.
        </p>
      )}
      <div className="mt-10 flex gap-3">
        {step > 0 && (
          <Button
            type="button"
            variant="outline"
            onClick={() => goToStep(step - 1)}
            className="h-12 px-6 text-base"
          >
            Back
          </Button>
        )}
        <Button type="submit" className="h-12 px-6 text-base">
          {step === REVIEW_STEP ? "Finish demonstration" : "Continue"}
        </Button>
      </div>
    </form>
  );
}
