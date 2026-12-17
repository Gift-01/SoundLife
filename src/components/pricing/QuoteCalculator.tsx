"use client";

import { useState } from "react";

import { ButtonLink } from "@/components/layout/ButtonLink";
import { PriceBreakdown } from "@/components/pricing/PriceBreakdown";
import { QuoteFields } from "@/components/pricing/QuoteFields";
import { getPackage } from "@/data/pricing";
import { bookingUrl, emptySelection, getAddOnsFor } from "@/lib/booking-params";
import { calculateQuote, canBookInstantly, MAX_UNITS, parseUnits } from "@/lib/quote";

export function QuoteCalculator() {
  const [selection, setSelection] = useState(emptySelection);

  const selectedPackage = getPackage(selection.packageId);
  const units = selectedPackage?.unit ? parseUnits(selection.units) : 1;
  const selectedAddOns = getAddOnsFor(selection.serviceId).filter(({ id }) =>
    selection.addOnIds.includes(id),
  );
  const quote =
    selectedPackage && units !== null
      ? calculateQuote(selectedPackage, units, selectedAddOns, selection.currency)
      : null;
  const canBook =
    selectedPackage && canBookInstantly(selectedPackage) && quote && quote.total !== null;

  return (
    <div className="grid overflow-hidden rounded-xl border bg-card lg:grid-cols-2">
      <form
        aria-label="Quotation calculator"
        className="p-6 sm:p-10"
        onSubmit={(event) => event.preventDefault()}
      >
        <QuoteFields
          values={selection}
          errors={
            units === null ? { units: `Enter a whole number from 1 to ${MAX_UNITS}.` } : undefined
          }
          onChange={(changes) => setSelection((current) => ({ ...current, ...changes }))}
        />
      </form>
      <div className="surface-stone flex flex-col p-6 sm:p-10">
        <h3 className="text-xl font-semibold">Your estimate</h3>
        <div aria-live="polite" className="mt-4">
          {quote ? (
            <PriceBreakdown quote={quote} />
          ) : (
            <p className="text-lg text-muted-foreground">
              {selectedPackage
                ? "Enter a valid quantity to see the breakdown."
                : "Choose a service and a package to see the breakdown."}
            </p>
          )}
        </div>
        {quote && (
          <ButtonLink
            href={bookingUrl(selection, canBook ? "instant" : "quotation")}
            className="mt-8 lg:mt-auto"
          >
            {canBook ? "Continue to booking" : "Request a quotation"}
          </ButtonLink>
        )}
      </div>
    </div>
  );
}
