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
import {
  emptySelection,
  readPath,
  readSelection,
  type QuoteSelection,
} from "@/lib/booking-params";
import {
  validateDetails,
  validateProject,
  validateReview,
  validateService,
} from "@/lib/validation";
import type { BookingPath, BookingValues, FormErrors } from "@/types/booking";

const steps = ["Service", "Project", "Your details", "Review"];
const validators = [validateService, validateProject, validateDetails, validateReview];
const REVIEW_STEP = steps.length - 1;

const createValues = (selection: QuoteSelection, path: BookingPath): BookingValues => ({
  ...selection,
  path,
  description: "",
  preferredDate: "",
  referenceLinks: "",
  budget: "",
  fullName: "",
  organisation: "",
  email: "",
  phone: "",
  whatsapp: "",
  country: "",
  hasAcceptedTerms: false,
});

/** Starts a fresh form whenever the visitor arrives with a different selection. */
export function BookingForm() {
  const searchParams = useSearchParams();
  const address = searchParams.toString();
  const params = new URLSearchParams(address);
  return (
    <BookingSteps
      key={address}
      initialSelection={readSelection(params)}
      initialPath={readPath(params)}
    />
  );
}

type BookingStepsProps = { initialSelection: QuoteSelection; initialPath: BookingPath };

function BookingSteps({ initialSelection, initialPath }: BookingStepsProps) {
  const [values, setValues] = useState(() => createValues(initialSelection, initialPath));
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
    const found = validators[step](values);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      focusFirstError(event.currentTarget);
    } else if (step === REVIEW_STEP) {
      setIsComplete(true);
    } else {
      goToStep(step + 1);
    }
  }

  function reset() {
    setValues(createValues(emptySelection, "quotation"));
    setFiles([]);
    setStep(0);
    setIsComplete(false);
  }

  if (isComplete) {
    return (
      <FormSuccess
        title={values.path === "instant" ? "Booking form finished" : "Enquiry form finished"}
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
        className="text-display mt-10 mb-8 scroll-mt-28 text-2xl sm:text-3xl outline-none"
      >
        {step === REVIEW_STEP ? `Check your ${values.path === "instant" ? "booking" : "enquiry"}` : steps[step]}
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
      {step === REVIEW_STEP && <ReviewStep {...stepProps} files={files} onEdit={goToStep} />}

      {step === REVIEW_STEP && (
        <p className="mt-8 text-muted-foreground">
          This form is a demonstration. Finishing it does not send anything, take a payment or
          confirm a booking.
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
