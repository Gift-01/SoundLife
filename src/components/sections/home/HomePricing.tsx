import { Check } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { TextLink } from "@/components/layout/TextLink";
import { QuickQuote } from "@/components/sections/home/QuickQuote";
import { defaultCurrency, extraCharges } from "@/data/pricing";
import { bookingUrl } from "@/lib/booking-params";
import { formatMoney } from "@/lib/format";
import { formatPackagePrice, getBookablePackages } from "@/lib/service-pricing";

/** The fixed-price packages, cheapest first. */
const fixedPackages = getBookablePackages("mixing-mastering");

/**
 * Published prices, then the estimate calculator. No package is marked "most popular", because
 * Lifesound has not named one. Live sound, recording and systems are quoted, so they get a
 * quote link rather than a card.
 */
export function HomePricing() {
  return (
    <>
      <section id="pricing" aria-labelledby="pricing-heading" className="section-y">
        <Container>
          <div className="reveal mx-auto max-w-[40rem] text-center">
            <h2 id="pricing-heading" className="text-h2">
              Transparent pricing
            </h2>
            <p className="mt-4 text-lead text-pretty text-muted-foreground">
              Mixing and mastering have published prices per song. Live sound, recording and audio
              systems are quoted for each project.
            </p>
          </div>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 xl:grid-cols-4">
            {fixedPackages.map((item) => {
              const amount = item.price[defaultCurrency];
              return (
                <li key={item.id} className="reveal">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card p-7 transition-[translate,box-shadow,border-color] duration-400 hover:-translate-y-1.5 hover:border-copper/50 hover:shadow-[0_24px_50px_-24px_rgb(37_39_34/0.35)] lg:p-8">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-copper transition-transform duration-500 group-hover:scale-x-100"
                    />
                    <h3 className="text-h4">{item.name}</h3>
                    <p className="mt-5 font-heading text-[2.75rem] leading-none font-bold tracking-tight tabular-nums">
                      {amount !== null && formatMoney(amount, defaultCurrency)}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      per {item.unit?.singular ?? "package"}
                    </p>
                    <p className="mt-6 border-t pt-6 text-pretty text-muted-foreground">
                      {item.description}
                    </p>
                    <ul className="mt-5 mb-8 grid gap-2.5 text-[0.9375rem]">
                      {item.includes.map((feature) => (
                        <li key={feature} className="flex gap-2.5">
                          <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-copper" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={bookingUrl({ packageId: item.id }, "instant")}
                      aria-label={`Book ${item.name}, ${formatPackagePrice(item)}`}
                      className="mt-auto inline-flex h-12 items-center justify-center rounded-full border border-foreground/15 bg-background text-[0.9375rem] font-semibold transition-colors duration-300 group-hover:border-[#252722] group-hover:bg-[#252722] group-hover:text-[#f6f5f1] focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none"
                    >
                      Book this package
                    </Link>
                  </article>
                </li>
              );
            })}
          </ul>

          <div className="reveal mt-10 grid gap-6 border-t pt-8 text-[0.9375rem] text-muted-foreground md:grid-cols-[1fr_auto] md:items-start">
            <p className="max-w-[44rem] text-pretty">
              {extraCharges.map(({ label, charge }) => `${label}: ${charge.toLowerCase()}`).join(". ")}
              .{" "}
              <TextLink href="/pricing">Full pricing and terms</TextLink>
            </p>
            <TextLink href="/booking" className="md:justify-self-end">
              Live sound, recording or a system? Request a quote
            </TextLink>
          </div>
        </Container>
      </section>

      <section
        id="estimate"
        aria-labelledby="estimate-heading"
        className="section-y surface-stone"
      >
        <Container>
          <div className="reveal mx-auto max-w-[40rem] text-center">
            <h2 id="estimate-heading" className="text-h2">
              Instant estimate
            </h2>
            <p className="mt-4 text-lead text-pretty text-muted-foreground">
              Choose a package and the number of songs. The written quote confirms the final price.
            </p>
          </div>
          <div className="reveal mx-auto mt-12 max-w-[40rem]">
            <QuickQuote />
          </div>
        </Container>
      </section>
    </>
  );
}
