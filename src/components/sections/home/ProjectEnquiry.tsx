import { Suspense } from "react";

import { BookingForm } from "@/components/forms/booking/BookingForm";
import { Container } from "@/components/layout/Container";

/**
 * The booking form itself, on the homepage, inside a dark section. It is the same form as
 * /booking, so its steps, its MP3 and WAV upload for mixing and mastering, and its
 * enquiry-versus-booking wording all stay as they are.
 */
export function ProjectEnquiry() {
  return (
    <section
      id="start-project"
      aria-labelledby="start-project-heading"
      className="surface-charcoal section-y bg-[#1b1c18]"
    >
      <Container>
        <div className="reveal mx-auto max-w-[42rem] text-center">
          <h2 id="start-project-heading" className="text-h2">
            Start your project
          </h2>
          <p className="mt-4 text-lead text-pretty text-muted-foreground">
            Tell us about your song, event or space. Mixing and mastering enquiries can include MP3
            or WAV files. We reply with a written quote, and nothing is booked until you approve it.
          </p>
        </div>
        <div className="reveal surface-light mx-auto mt-12 max-w-4xl rounded-2xl bg-background p-5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] sm:p-8 lg:p-10">
          {/* The form reads a selection from the address, which is only known in the browser. */}
          <Suspense fallback={<p className="min-h-128 text-lg">Loading the enquiry form…</p>}>
            <BookingForm />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
