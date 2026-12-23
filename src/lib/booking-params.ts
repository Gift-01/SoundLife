import { addOns, currencies, defaultCurrency, getPackage, packages } from "@/data/pricing";
import { getService } from "@/data/services";
import { canBookInstantly } from "@/lib/quote";
import type { BookingPath, BookingValues } from "@/types/booking";

export type QuoteSelection = Pick<
  BookingValues,
  "serviceId" | "packageId" | "units" | "addOnIds" | "currency"
>;

export const emptySelection: QuoteSelection = {
  serviceId: "",
  packageId: "",
  units: "1",
  addOnIds: [],
  currency: defaultCurrency,
};

export function getAddOnsFor(serviceId: string) {
  return addOns.filter((addOn) => addOn.serviceId === serviceId);
}

export function hasInstantBooking(serviceId: string) {
  return packages.some((item) => item.serviceId === serviceId && canBookInstantly(item));
}

/** Carries a selection to the booking page. Contains no personal details. */
export function bookingUrl(selection: Partial<QuoteSelection>, path: BookingPath = "quotation") {
  const { serviceId, packageId, units, addOnIds = [], currency } = selection;
  const params = new URLSearchParams();
  if (path === "instant") params.set("type", path);
  if (currency) params.set("currency", currency);
  if (serviceId) params.set("service", serviceId);
  if (packageId) params.set("package", packageId);
  if (packageId && units) params.set("units", units);
  if (addOnIds.length > 0) params.set("addons", addOnIds.join(","));
  return `/booking?${params}`;
}

/** Opens the form on instant booking only when the selection allows it. */
export function readPath(params: URLSearchParams): BookingPath {
  const { serviceId, packageId } = readSelection(params);
  const selected = getPackage(packageId);
  const isAvailable = selected ? canBookInstantly(selected) : hasInstantBooking(serviceId);
  return params.get("type") === "instant" && isAvailable ? "instant" : "quotation";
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
    currency:
      currencies.find(({ code }) => code === params.get("currency"))?.code ?? defaultCurrency,
  };
}
