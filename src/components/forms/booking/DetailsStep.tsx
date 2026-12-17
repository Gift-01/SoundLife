import { FormField, inputSize } from "@/components/forms/FormField";
import { Input } from "@/components/ui/input";
import type { BookingStepProps } from "@/types/booking";

const fields = [
  { name: "fullName", label: "Full name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email address", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
  { name: "location", label: "Location", type: "text", hint: "City and country" },
] as const;

export function DetailsStep({ values, errors, onChange }: BookingStepProps) {
  return (
    <div className="grid gap-6">
      {fields.map(({ name, label, type, ...field }) => (
        <FormField
          key={name}
          label={label}
          hint={"hint" in field ? field.hint : undefined}
          error={errors[name]}
        >
          {(control) => (
            <Input
              {...control}
              type={type}
              autoComplete={"autoComplete" in field ? field.autoComplete : undefined}
              className={inputSize}
              value={values[name]}
              onChange={(event) => onChange({ [name]: event.target.value })}
            />
          )}
        </FormField>
      ))}
    </div>
  );
}
