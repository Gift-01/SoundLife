import { Suspense } from "react";

import { BookingForm } from "@/components/forms/booking/BookingForm";
import { Section, SectionHeading } from "@/components/layout/Section";

/**
 * The booking form itself, on the homepage, inside a dark section. It is the same form as
 * /booking, so its steps, its MP3 and WAV upload for mixing and mastering, and its
 * enquiry-versus-booking wording all stay as they are.
 */
export function ProjectEnquiry() {
  return (
    <Section
      id="start-project"
      tone="ink"
      labelledBy="start-project-heading"
      className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-16"
    >
        <SectionHeading id="start-project-heading" title="Start your project" className="lg:col-span-4 lg:self-start">
          Tell us about your song, event or space. Mixing and mastering enquiries can include MP3 or
          WAV files. We reply with a written quote, and nothing is booked until you approve it.
        </SectionHeading>
        <div className="reveal surface-light rounded-2xl bg-background p-5 sm:p-8 lg:col-span-8 lg:p-10">
          {/* The form reads a selection from the address, which is only known in the browser. */}
          <Suspense fallback={<p className="min-h-128 text-lg">Loading the enquiry form…</p>}>
            <BookingForm />
          </Suspense>
        </div>
    </Section>
  );
}
