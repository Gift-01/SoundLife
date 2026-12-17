import { QuoteFields } from "@/components/pricing/QuoteFields";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { getPackage, packages } from "@/data/pricing";
import { canBookInstantly } from "@/lib/quote";
import type { BookingPath, BookingStepProps } from "@/types/booking";

const hasInstantPackages = packages.some(canBookInstantly);

const paths: { value: BookingPath; title: string; text: string; isDisabled: boolean }[] = [
  {
    value: "quotation",
    title: "Request a quotation",
    text: "For any service. The price depends on your project.",
    isDisabled: false,
  },
  {
    value: "instant",
    title: "Instant booking",
    text: hasInstantPackages
      ? "For packages with a fixed price. No payment is taken."
      : "Not available yet, because no fixed prices have been published.",
    isDisabled: !hasInstantPackages,
  },
];

export function ServiceStep({ values, errors, onChange }: BookingStepProps) {
  function changePath(path: BookingPath) {
    const selected = getPackage(values.packageId);
    const isStillValid = path === "quotation" || (selected && canBookInstantly(selected));
    onChange(isStillValid ? { path } : { path, serviceId: "", packageId: "", addOnIds: [] });
  }

  return (
    <div className="grid gap-8">
      <RadioGroup
        aria-label="Type of enquiry"
        value={values.path}
        onValueChange={(value) => changePath(value === "instant" ? "instant" : "quotation")}
        className="gap-4 sm:grid-cols-2"
      >
        {paths.map(({ value, title, text, isDisabled }) => (
          <label
            key={value}
            className="flex gap-3 rounded-lg border bg-card p-5 not-has-data-disabled:cursor-pointer has-data-checked:border-primary has-data-disabled:bg-transparent"
          >
            <RadioGroupItem value={value} disabled={isDisabled} className="mt-1" />
            <span>
              <span className="block font-semibold">{title}</span>
              <span className="mt-1 block text-muted-foreground">{text}</span>
            </span>
          </label>
        ))}
      </RadioGroup>
      <QuoteFields
        values={values}
        errors={errors}
        instantOnly={values.path === "instant"}
        packageRequired={values.path === "instant"}
        onChange={onChange}
      />
    </div>
  );
}
