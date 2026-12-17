import { PlaceholderNote } from "@/components/layout/PlaceholderNote";
import { Section } from "@/components/layout/Section";
import { PageHeader } from "@/components/sections/PageHeader";
import type { Policy } from "@/types/content";

export function PolicyPage({ policy }: { policy: Policy }) {
  return (
    <>
      <PageHeader title={policy.title}>{policy.summary}</PageHeader>
      <Section>
        <div className="max-w-3xl">
          {!policy.approved && (
            <p className="rounded-xl bg-muted p-6 text-lg">
              <strong>This policy has not been written yet.</strong> The outline below shows what it
              will cover. It is not legal text and does not apply to any booking.
            </p>
          )}
          {policy.sections.map(({ heading, covers }) => (
            <section key={heading} className="mt-10">
              <h2 className="text-2xl font-semibold">{heading}</h2>
              {policy.approved ? (
                <p className="mt-3 text-lg">{covers}</p>
              ) : (
                <PlaceholderNote className="mt-3">This section will explain {covers}</PlaceholderNote>
              )}
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
