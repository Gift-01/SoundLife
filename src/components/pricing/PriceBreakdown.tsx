import { formatMoney } from "@/lib/format";
import type { Quote } from "@/types/pricing";

export function PriceBreakdown({ quote }: { quote: Quote }) {
  const money = (amount: number | null) =>
    amount === null ? "On request" : formatMoney(amount, quote.currency);

  return (
    <div>
      <dl>
        {quote.lines.map(({ label, quantity, unitPrice, amount }) => (
          <div key={label} className="flex justify-between gap-6 border-b py-4">
            <dt>
              {label}
              <span className="block text-sm text-muted-foreground tabular-nums">
                {quantity} × {money(unitPrice)}
              </span>
            </dt>
            <dd className="text-right tabular-nums">{money(amount)}</dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-6 pt-5">
          <dt className="font-semibold">Estimated total</dt>
          <dd className="text-2xl font-semibold tabular-nums">{money(quote.total)}</dd>
        </div>
      </dl>
      <p className="mt-4 text-sm text-muted-foreground">
        {quote.total === null
          ? "At least one price in this currency is not published yet, so there is no total. Send your selection as an enquiry to ask for a quotation."
          : "This is an estimate. The final price depends on the details of your project."}
      </p>
    </div>
  );
}
