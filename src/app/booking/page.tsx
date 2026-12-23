import { Suspense } from "react";

import { BookingForm } from "@/components/forms/booking/BookingForm";
import { Section } from "@/components/layout/Section";
import { PageHeader } from "@/components/sections/PageHeader";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Book a Service",
  description:
    "Request a quotation or book a fixed-price service for mixing, mastering, live sound, recording or audio systems.",
  path: "/booking",
});

export default function BookingPage() {
  return (
    <>
      <PageHeader title="Book a service">
        Four short steps. This website does not take payments, and you can review everything at the
        end.
      </PageHeader>
      <Section>
        {/* The form reads the selected package from the address, which is only known in the browser. */}
        <div className="max-w-4xl">
          <Suspense fallback={<p className="min-h-128 text-lg">Loading the booking form…</p>}>
            <BookingForm />
          </Suspense>
        </div>
      </Section>
    </>
  );
}
