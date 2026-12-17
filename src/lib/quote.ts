import type { AddOn, Currency, Quote, QuoteLine, ServicePackage } from "@/types/pricing";

export const MAX_UNITS = 100;

/** Returns the whole number typed, or null if it is not between 1 and MAX_UNITS. */
export function parseUnits(input: string) {
  if (!/^\d+$/.test(input.trim())) return null;
  const units = Number(input);
  return units >= 1 && units <= MAX_UNITS ? units : null;
}

export function canBookInstantly(item: ServicePackage) {
  return item.fixedPrice && (item.price.NGN !== null || item.price.USD !== null);
}

export function calculateQuote(
  item: ServicePackage,
  units: number,
  selectedAddOns: AddOn[],
  currency: Currency,
): Quote {
  const line = (label: string, quantity: number, unitPrice: number | null): QuoteLine => ({
    label,
    quantity,
    unitPrice,
    amount: unitPrice === null ? null : unitPrice * quantity,
  });

  const packageQuantity = item.unit ? units : 1;
  const lines = [
    line(item.name, packageQuantity, item.price[currency]),
    ...selectedAddOns.map((addOn) =>
      line(addOn.name, addOn.perUnit ? packageQuantity : 1, addOn.price[currency]),
    ),
  ];

  const total = lines.reduce<number | null>(
    (sum, { amount }) => (sum === null || amount === null ? null : sum + amount),
    0,
  );

  return { currency, lines, total };
}
