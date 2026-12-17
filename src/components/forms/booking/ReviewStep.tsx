import { TermsCheckbox } from "@/components/forms/booking/TermsCheckbox";
import { PriceBreakdown } from "@/components/pricing/PriceBreakdown";
import { Button } from "@/components/ui/button";
import { getPackage } from "@/data/pricing";
import { getService } from "@/data/services";
import { getAddOnsFor } from "@/lib/booking-params";
import { calculateQuote, parseUnits } from "@/lib/quote";
import type { BookingStepProps } from "@/types/booking";

type ReviewStepProps = BookingStepProps & { files: File[]; onEdit: (step: number) => void };

export function ReviewStep({ values, errors, onChange, files, onEdit }: ReviewStepProps) {
  const isInstant = values.path === "instant";
  const service = getService(values.serviceId);
  const selectedPackage = getPackage(values.packageId);
  const selectedAddOns = getAddOnsFor(values.serviceId).filter(({ id }) =>
    values.addOnIds.includes(id),
  );
  const quote =
    selectedPackage &&
    calculateQuote(selectedPackage, parseUnits(values.units) ?? 1, selectedAddOns, values.currency);

  const groups = [
    {
      title: "Service",
      rows: [
        ["Type", isInstant ? "Instant booking" : "Quotation"],
        ["Service", service?.title],
        ["Package", selectedPackage?.name ?? "Not sure yet"],
      ],
    },
    {
      title: "Project",
      rows: [
        ["Description", values.description],
        ["Completion date", values.preferredDate],
        ...(isInstant ? [] : [["Budget", values.budget]]),
        ["Reference links", values.referenceLinks],
        ...(service?.acceptsAudio
          ? [["Audio files", files.map((file) => file.name).join(", ")]]
          : []),
      ],
    },
    {
      title: "Your details",
      rows: [
        ["Full name", values.fullName],
        ["Artist or organisation", values.organisation],
        ["Email", values.email],
        ["Phone", values.phone],
        ["WhatsApp", values.whatsapp],
        ["Country", values.country],
      ],
    },
  ];

  return (
    <div className="grid gap-10">
      {groups.map(({ title, rows }, index) => (
        <section key={title} aria-label={title}>
          <div className="flex items-center justify-between border-b pb-2">
            <h3 className="text-lg font-semibold">{title}</h3>
            <Button
              type="button"
              variant="ghost"
              aria-label={`Edit ${title.toLowerCase()}`}
              onClick={() => onEdit(index)}
              className="h-11 px-4 text-base"
            >
              Edit
            </Button>
          </div>
          <dl className="mt-3 grid gap-3">
            {rows.map(([label, value]) => (
              <div key={label} className="grid gap-x-6 sm:grid-cols-[9rem_1fr]">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="min-w-0 break-words whitespace-pre-line">{value || "Not given"}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      {quote && (
        <section aria-label="Price">
          <h3 className="border-b pb-3 text-lg font-semibold">Price</h3>
          <PriceBreakdown quote={quote} />
        </section>
      )}
      {isInstant && (
        <TermsCheckbox
          isChecked={values.hasAcceptedTerms}
          error={errors.hasAcceptedTerms}
          onChange={(hasAcceptedTerms) => onChange({ hasAcceptedTerms })}
        />
      )}
    </div>
  );
}
