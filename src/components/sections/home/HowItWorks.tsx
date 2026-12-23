import { Info } from "lucide-react";

import { Section } from "@/components/layout/Section";
import { TextLink } from "@/components/layout/TextLink";
import { primaryAction } from "@/data/site";
import { cn } from "@/lib/utils";

/** Steps 5 and 6 follow the deposit and payment terms in the Refund and Cancellation Policy. */
const steps = [
  {
    title: "Submit an enquiry",
    text: "Choose the service that fits. For mixing and mastering, you can attach MP3 or WAV files.",
  },
  {
    title: "Tell us about your project",
    text: "Your song, event or space: dates, scope and anything we should hear or see.",
  },
  {
    title: "We review the requirements",
    text: "Lifesound checks the details and asks questions if anything is unclear.",
  },
  { title: "Receive a quotation", text: "A clear price and timeline for the agreed scope." },
  {
    title: "Approve the project",
    text: "Accept the quotation and pay the deposit. Your project is confirmed at this point.",
  },
  {
    title: "Production and delivery",
    text: "Work begins, you review and request revisions, and final files are delivered on full payment.",
  },
];

/** Pass the display class (flex) with className, so it can be shown on some screen sizes only. */
function BookingNotice({ className }: { className?: string }) {
  return (
    <p className={cn("gap-3 border-l-3 border-foreground bg-card p-5", className)}>
      <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <span>
        <strong className="font-semibold">An enquiry is not a booking.</strong> Your date or slot is
        confirmed only after you approve the quotation and the deposit is received.
      </span>
    </p>
  );
}

function Steps({ from, to }: { from: number; to: number }) {
  return (
    <ol start={from + 1} className="grid md:grid-cols-2 md:gap-x-10">
      {steps.slice(from, to).map(({ title, text }, offset) => (
        <li
          key={title}
          className="reveal relative grid grid-cols-[2.5rem_1fr] gap-x-4 pb-8 before:absolute before:top-10 before:bottom-0 before:left-[1.1rem] before:w-px before:bg-border md:block md:border-t md:pt-6 md:pb-8 md:before:hidden"
        >
          <span aria-hidden="true" className="font-heading text-[2rem] leading-none font-bold tabular-nums">
            {from + offset + 1}
          </span>
          <div>
            <h3 className="text-h4 md:mt-4">{title}</h3>
            <p className="mt-2 text-pretty text-muted-foreground">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function HowItWorks() {
  return (
    <Section labelledBy="process-heading" className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
      <div className="lg:col-span-4">
        <div className="reveal lg:sticky lg:top-30">
          <h2 id="process-heading" className="text-h2">
            A Straightforward Process.
          </h2>
          <p className="mt-5 text-lead text-muted-foreground">
            From your first message to the final files, here is what happens.
          </p>
        </div>
      </div>
      <div className="lg:col-span-8">
        <Steps from={0} to={2} />
        {/* Between steps 2 and 3 on wider screens, where it is read before the review begins. */}
        <BookingNotice className="reveal mb-8 hidden md:flex" />
        <Steps from={2} to={steps.length} />
        <BookingNotice className="reveal flex md:hidden" />
        <TextLink href={primaryAction.href} className="mt-6">
          Start your enquiry
        </TextLink>
      </div>
    </Section>
  );
}
