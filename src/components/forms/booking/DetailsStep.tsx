import { FormField, inputSize } from "@/components/forms/FormField";
import { Input } from "@/components/ui/input";
import type { BookingStepProps } from "@/types/booking";

const fields = [
  { name: "fullName", label: "Full name", type: "text", autoComplete: "name", required: true },
  {
    name: "organisation",
    label: "Artist or organisation name",
    type: "text",
    autoComplete: "organization",
    required: false,
  },
  { name: "email", label: "Email address", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", required: true },
  { name: "whatsapp", label: "WhatsApp number", type: "tel", autoComplete: "tel", required: false },
  {
    name: "country",
    label: "Country",
    type: "text",
    autoComplete: "country-name",
    required: true,
  },
] as const;

export function DetailsStep({ values, errors, onChange }: BookingStepProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {fields.map(({ name, label, type, autoComplete, required }) => (
        <FormField key={name} label={label} required={required} error={errors[name]}>
          {(control) => (
            <Input
              {...control}
              type={type}
              autoComplete={autoComplete}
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
