import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ButtonLink } from "@/components/layout/ButtonLink";
import { Container } from "@/components/layout/Container";
import { primaryAction } from "@/data/site";
import { bookingUrl } from "@/lib/booking-params";
import type { ServiceId } from "@/types/content";

/** One-click starts for each kind of client. Each opens the enquiry with the service chosen. */
const situations: { label: string; serviceId: ServiceId }[] = [
  { label: "I have a song to mix or master", serviceId: "mixing-mastering" },
  { label: "I'm planning an event", serviceId: "live-sound" },
  { label: "I want a performance recorded", serviceId: "live-recording" },
  { label: "I need a sound system for a space", serviceId: "audio-systems" },
];

/** Closing call to action. */
export function FinalCta() {
  return (
    <section aria-labelledby="cta-heading" className="surface-stone">
      <Container className="section-y grid gap-12 lg:grid-cols-12 lg:gap-x-8">
        <div className="reveal lg:col-span-7">
          <h2 id="cta-heading" className="max-w-[38rem] text-h2">
            Tell Us What You&apos;re Working On.
          </h2>
          <p className="mt-5 max-w-[34rem] text-lead text-muted-foreground">
            Share the details of your song, event or space, and let us help you find the right
            audio solution.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={primaryAction.href}>{primaryAction.label}</ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Contact Us
            </ButtonLink>
          </div>
        </div>
        <nav aria-labelledby="situations-heading" className="reveal lg:col-span-5">
          <h3 id="situations-heading" className="text-label text-muted-foreground">
            Start from your situation
          </h3>
          <ul className="mt-4 grid border-t md:grid-cols-2 md:gap-x-8 lg:grid-cols-1">
            {situations.map(({ label, serviceId }) => (
              <li key={serviceId} className="border-b">
                <Link
                  href={bookingUrl({ serviceId })}
                  className="group flex min-h-14 items-center justify-between gap-4 font-medium hover:underline hover:decoration-copper hover:underline-offset-4"
                >
                  {label}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
