import { PlaceholderNote } from "@/components/layout/PlaceholderNote";
import { Section } from "@/components/layout/Section";
import { PageHeader } from "@/components/sections/PageHeader";
import type { Policy } from "@/types/content";

const statusMessages: Record<Policy["status"], { title: string; text: string } | null> = {
  outline: {
    title: "This policy has not been written yet.",
    text: "The outline below shows what it will cover. It is not legal text and does not apply to any booking.",
  },
  pending: {
    title: "One detail is still being confirmed.",
    text: "Please ask us how many revisions are included before you book.",
  },
  approved: null,
};

export function PolicyPage({ policy }: { policy: Policy }) {
  const message = statusMessages[policy.status];

  return (
    <>
      <PageHeader title={policy.title}>{policy.summary}</PageHeader>
      <Section>
        <div className="grid max-w-3xl gap-10 text-lg">
          {message && (
            <p className="rounded-lg border bg-card p-6">
              <strong>{message.title}</strong> {message.text}
            </p>
          )}
          {policy.sections.map(({ heading, paragraphs = [], points = [], note }) => (
            <section key={heading}>
              <h2 className="text-2xl font-semibold">{heading}</h2>
              <div className="mt-3 grid gap-3">
                {note && <PlaceholderNote>{note}</PlaceholderNote>}
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {points.length > 0 && (
                  <ul className="grid list-disc gap-3 pl-6 marker:text-muted-foreground">
                    {points.map(({ label, text }) => (
                      <li key={text}>
                        {label && <strong className="font-semibold">{label}: </strong>}
                        {text}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
