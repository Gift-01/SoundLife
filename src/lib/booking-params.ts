import { addOns, getPackage } from "@/data/pricing";
import { getService } from "@/data/services";
import type { BookingValues } from "@/types/booking";

export type QuoteSelection = Pick<
  BookingValues,
  "serviceId" | "packageId" | "units" | "addOnIds" | "currency"
>;

export const emptySelection: QuoteSelection = {
  serviceId: "",
  packageId: "",
  units: "1",
  addOnIds: [],
  currency: "NGN",
};

export function getAddOnsFor(serviceId: string) {
  return addOns.filter((addOn) => addOn.serviceId === serviceId);
}

/** Carries a calculator selection to the booking page. Contains no personal details. */
export function bookingUrl({ serviceId, packageId, units, addOnIds, currency }: QuoteSelection) {
  const params = new URLSearchParams({ currency });
  if (serviceId) params.set("service", serviceId);
  if (packageId) params.set("package", packageId);
  if (packageId && units) params.set("units", units);
  if (addOnIds.length > 0) params.set("addons", addOnIds.join(","));
  return `/booking?${params}`;
}

/** Reads a selection from the address, ignoring anything that does not exist. */
export function readSelection(params: URLSearchParams): QuoteSelection {
  const selectedPackage = getPackage(params.get("package") ?? "");
  const serviceId = selectedPackage?.serviceId ?? getService(params.get("service") ?? "")?.id ?? "";
  const requestedAddOns = params.get("addons")?.split(",") ?? [];

  return {
    serviceId,
    packageId: selectedPackage?.id ?? "",
    units: params.get("units") ?? "1",
    addOnIds: getAddOnsFor(serviceId)
      .map(({ id }) => id)
      .filter((id) => requestedAddOns.includes(id)),
    currency: params.get("currency") === "USD" ? "USD" : "NGN",
  };
}
