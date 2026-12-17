"use client";

import { useState } from "react";

import { FormField, focusFirstError, inputSize, textareaSize } from "@/components/forms/FormField";
import { FormSuccess } from "@/components/forms/FormSuccess";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { validateContact, type ContactValues } from "@/lib/validation";
import type { FormErrors } from "@/types/booking";

const emptyValues: ContactValues = { fullName: "", email: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState<FormErrors<ContactValues>>({});
  const [isComplete, setIsComplete] = useState(false);

  function update(name: keyof ContactValues, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) focusFirstError(event.currentTarget);
    else setIsComplete(true);
  }

  if (isComplete) {
    return (
      <FormSuccess
        title="Your message is complete"
        resetLabel="Write another message"
        onReset={() => {
          setValues(emptyValues);
          setIsComplete(false);
        }}
      />
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-6">
      <FormField label="Full name" error={errors.fullName}>
        {(control) => (
          <Input
            {...control}
            autoComplete="name"
            className={inputSize}
            value={values.fullName}
            onChange={(event) => update("fullName", event.target.value)}
          />
        )}
      </FormField>
      <FormField label="Email address" error={errors.email}>
        {(control) => (
          <Input
            {...control}
            type="email"
            autoComplete="email"
            className={inputSize}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
          />
        )}
      </FormField>
      <FormField label="Message" error={errors.message}>
        {(control) => (
          <Textarea
            {...control}
            className={textareaSize}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
          />
        )}
      </FormField>
      <p className="text-sm text-muted-foreground">
        This form is a demonstration. It checks your message but does not send it.
      </p>
      <Button type="submit" className="h-12 justify-self-start px-6 text-base">
        Check message
      </Button>
    </form>
  );
}
