"use client";

import { FormField, inputSize, selectSize } from "@/components/forms/FormField";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { currencies, getPackage, packages } from "@/data/pricing";
import { getService, services } from "@/data/services";
import { getAddOnsFor, type QuoteSelection } from "@/lib/booking-params";
import { formatMoney } from "@/lib/format";
import { canBookInstantly, MAX_UNITS } from "@/lib/quote";
import type { FormErrors } from "@/types/booking";
import type { Price } from "@/types/pricing";

type QuoteFieldsProps = {
  values: QuoteSelection;
  errors?: FormErrors<QuoteSelection>;
  /** Limits the choice to packages that can be booked instantly. */
  instantOnly?: boolean;
  /** Allows a visitor to continue without knowing which package they need. */
  packageRequired?: boolean;
  onChange: (changes: Partial<QuoteSelection>) => void;
};

/** Service, package, quantity, add-ons and currency. Used by the calculator and the booking form. */
export function QuoteFields(props: QuoteFieldsProps) {
  const { values, errors = {}, instantOnly = false, packageRequired = true, onChange } = props;
  const availablePackages = packages.filter((item) => !instantOnly || canBookInstantly(item));
  const availableServices = services.filter(({ id }) =>
    availablePackages.some((item) => item.serviceId === id),
  );
  const unit = getPackage(values.packageId)?.unit;
  const addOns = getAddOnsFor(values.serviceId);

  function priceLabel(price: Price) {
    const amount = price[values.currency];
    return amount === null ? "price on request" : formatMoney(amount, values.currency);
  }

  function toggleAddOn(id: string, isSelected: boolean) {
    const others = values.addOnIds.filter((addOnId) => addOnId !== id);
    onChange({ addOnIds: isSelected ? [...others, id] : others });
  }

  return (
    <div className="grid gap-6">
      <FormField label="Service" error={errors.serviceId}>
        {(control) => (
          <NativeSelect
            {...control}
            className={selectSize}
            value={values.serviceId}
            onChange={(event) =>
              onChange({
                serviceId: getService(event.target.value)?.id ?? "",
                packageId: "",
                addOnIds: [],
              })
            }
          >
            <NativeSelectOption value="">Choose a service</NativeSelectOption>
            {availableServices.map(({ id, title }) => (
              <NativeSelectOption key={id} value={id}>
                {title}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        )}
      </FormField>

      {values.serviceId && (
        <FormField label="Package" required={packageRequired} error={errors.packageId}>
          {(control) => (
            <NativeSelect
              {...control}
              className={selectSize}
              value={values.packageId}
              onChange={(event) => onChange({ packageId: event.target.value })}
            >
              <NativeSelectOption value="">
                {packageRequired ? "Choose a package" : "I am not sure yet"}
              </NativeSelectOption>
              {availablePackages
                .filter((item) => item.serviceId === values.serviceId)
                .map(({ id, name }) => (
                  <NativeSelectOption key={id} value={id}>
                    {name}
                  </NativeSelectOption>
                ))}
            </NativeSelect>
          )}
        </FormField>
      )}

      {unit && (
        <FormField
          label={`Number of ${unit.plural}`}
          hint={`From 1 to ${MAX_UNITS}`}
          error={errors.units}
        >
          {(control) => (
            <Input
              {...control}
              inputMode="numeric"
              className={`${inputSize} max-w-32`}
              value={values.units}
              onChange={(event) => onChange({ units: event.target.value })}
            />
          )}
        </FormField>
      )}

      {values.packageId && addOns.length > 0 && (
        <fieldset>
          <legend className="font-medium">Additional services</legend>
          <div className="mt-1">
            {addOns.map(({ id, name, price }) => (
              <label key={id} className="flex min-h-11 cursor-pointer items-center gap-3">
                <Checkbox
                  className="size-5"
                  checked={values.addOnIds.includes(id)}
                  onCheckedChange={(checked) => toggleAddOn(id, checked)}
                />
                <span>
                  {name}
                  <span className="text-muted-foreground"> ({priceLabel(price)})</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <FormField label="Currency" error={errors.currency}>
        {(control) => (
          <NativeSelect
            {...control}
            className={selectSize}
            value={values.currency}
            onChange={(event) =>
              onChange({ currency: event.target.value === "USD" ? "USD" : "NGN" })
            }
          >
            {currencies.map(({ code, label }) => (
              <NativeSelectOption key={code} value={code}>
                {label}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        )}
      </FormField>
    </div>
  );
}
