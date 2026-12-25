"use client";

import { useId, useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import Link from "next/link";

import { defaultCurrency } from "@/data/pricing";
import { bookingUrl, getAddOnsFor } from "@/lib/booking-params";
import { formatMoney } from "@/lib/format";
import { calculateQuote, MAX_UNITS } from "@/lib/quote";
import { formatPackagePrice, getBookablePackages } from "@/lib/service-pricing";
import { cn } from "@/lib/utils";

const SERVICE_ID = "mixing-mastering";
const packageOptions = getBookablePackages(SERVICE_ID);
const addOnOptions = getAddOnsFor(SERVICE_ID).filter(({ price }) => price[defaultCurrency] !== null);

const optionClass =
  "flex cursor-pointer items-center gap-4 rounded-xl border bg-background px-4 py-3.5 transition-colors duration-200 hover:border-copper has-checked:border-[#252722] has-checked:bg-card has-focus-visible:ring-3 has-focus-visible:ring-ring/60";

/**
 * The homepage estimate: one fixed-price package, any priced add-ons and a number of songs. It uses
 * the same calculation as the pricing page and the booking form, and passes the selection on to
 * the booking form, where the visitor can attach MP3 or WAV files.
 */
export function QuickQuote() {
  const [packageId, setPackageId] = useState(packageOptions[0]?.id ?? "");
  const [addOnIds, setAddOnIds] = useState<string[]>([]);
  const [songs, setSongs] = useState(1);
  const id = useId();

  const selected = packageOptions.find((item) => item.id === packageId);
  const addOns = addOnOptions.filter((addOn) => addOnIds.includes(addOn.id));
  const quote = selected ? calculateQuote(selected, songs, addOns, defaultCurrency) : null;
  const setSongCount = (value: number) =>
    setSongs(Math.min(MAX_UNITS, Math.max(1, Number.isFinite(value) ? Math.round(value) : 1)));

  return (
    <form
      aria-label="Estimate calculator"
      onSubmit={(event) => event.preventDefault()}
      className="rounded-2xl border bg-card p-5 shadow-[0_30px_60px_-30px_rgb(37_39_34/0.3)] sm:p-8"
    >
      <fieldset>
        <legend className="text-label text-muted-foreground">Package</legend>
        <div className="mt-3 grid gap-2.5">
          {packageOptions.map((item) => (
            <label key={item.id} className={optionClass}>
              <input
                type="radio"
                name={`${id}-package`}
                value={item.id}
                checked={packageId === item.id}
                onChange={() => setPackageId(item.id)}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className="grid size-5 shrink-0 place-items-center rounded-full border-2 border-input transition-colors peer-checked:border-[#252722] peer-checked:bg-[#252722]"
              >
                <span className="size-1.5 rounded-full bg-white" />
              </span>
              <span className="flex-1 font-medium">{item.name}</span>
              <span className="text-[0.9375rem] text-muted-foreground tabular-nums">
                {formatPackagePrice(item)}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {addOnOptions.length > 0 && (
        <fieldset className="mt-7">
          <legend className="text-label text-muted-foreground">Add-ons</legend>
          <div className="mt-3 grid gap-2.5">
            {addOnOptions.map((addOn) => (
              <label key={addOn.id} className={optionClass}>
                <input
                  type="checkbox"
                  checked={addOnIds.includes(addOn.id)}
                  onChange={(event) =>
                    setAddOnIds((current) =>
                      event.target.checked
                        ? [...current, addOn.id]
                        : current.filter((other) => other !== addOn.id),
                    )
                  }
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className="grid size-5 shrink-0 place-items-center rounded-[5px] border-2 border-input transition-colors peer-checked:border-[#252722] peer-checked:bg-[#252722] [&>svg]:scale-0 [&>svg]:transition-transform peer-checked:[&>svg]:scale-100"
                >
                  <Check className="size-3.5 text-white" strokeWidth={3} />
                </span>
                <span className="flex-1 font-medium">{addOn.name}</span>
                <span className="text-[0.9375rem] text-muted-foreground tabular-nums">
                  {formatMoney(addOn.price[defaultCurrency] ?? 0, defaultCurrency)}
                  {addOn.perUnit ? " per song" : ""}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="mt-7">
        <label htmlFor={`${id}-songs`} className="text-label text-muted-foreground">
          Number of songs
        </label>
        <div className="mt-3 flex items-stretch overflow-hidden rounded-xl border bg-background">
          <button
            type="button"
            onClick={() => setSongCount(songs - 1)}
            disabled={songs <= 1}
            aria-label="One song fewer"
            className="grid w-14 place-items-center transition-colors hover:bg-muted disabled:opacity-40"
          >
            <Minus aria-hidden="true" className="size-4" />
          </button>
          <input
            id={`${id}-songs`}
            type="number"
            inputMode="numeric"
            min={1}
            max={MAX_UNITS}
            value={songs}
            onChange={(event) => setSongCount(event.target.valueAsNumber)}
            className="h-13 min-w-0 flex-1 border-x bg-transparent text-center font-heading text-lg font-bold tabular-nums outline-none focus-visible:bg-card"
          />
          <button
            type="button"
            onClick={() => setSongCount(songs + 1)}
            disabled={songs >= MAX_UNITS}
            aria-label="One song more"
            className="grid w-14 place-items-center transition-colors hover:bg-muted disabled:opacity-40"
          >
            <Plus aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>

      <div className="surface-charcoal mt-8 rounded-xl p-6 text-center sm:p-8">
        <p className="text-label text-muted-foreground">Estimated total</p>
        <p
          aria-live="polite"
          className="mt-2 font-heading text-5xl font-bold tracking-tight tabular-nums"
        >
          {quote?.total != null ? formatMoney(quote.total, defaultCurrency) : "—"}
        </p>
        {quote && (
          <ul className="mx-auto mt-4 grid max-w-sm gap-1 text-sm text-muted-foreground">
            {quote.lines.map((line) => (
              <li key={line.label} className="flex justify-between gap-4">
                <span>
                  {line.label} × {line.quantity}
                </span>
                <span className="tabular-nums">
                  {line.amount !== null ? formatMoney(line.amount, defaultCurrency) : "On request"}
                </span>
              </li>
            ))}
          </ul>
        )}
        <p className="mx-auto mt-5 max-w-sm text-[0.8125rem] text-pretty text-muted-foreground">
          For songs up to 10 minutes. Longer songs and replaced files cost extra. This is an
          estimate, not a booking.
        </p>
        <Link
          href={bookingUrl({
            serviceId: SERVICE_ID,
            packageId,
            units: String(songs),
            addOnIds,
            currency: defaultCurrency,
          })}
          className={cn(
            "mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#f6f5f1] text-[0.9375rem] font-semibold text-[#252722] transition-colors duration-300 hover:bg-copper hover:text-white focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none",
          )}
        >
          Continue with this enquiry
        </Link>
      </div>
    </form>
  );
}
