import { PlaceholderNote } from "@/components/layout/PlaceholderNote";
import { Section } from "@/components/layout/Section";
import { TextLink } from "@/components/layout/TextLink";
import { PageHeader } from "@/components/sections/PageHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/data/faqs";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about mixing and mastering, audio files, booking, live sound and audio systems consultation.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHeader title="Frequently asked questions" />
      <Section className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-16">
        <div className="lg:col-span-4">
          <p className="text-lead text-muted-foreground">
            If your question is not here, send it to us.
          </p>
          <TextLink href="/contact" className="mt-4">
            Contact us
          </TextLink>
        </div>
        <Accordion className="border-y lg:col-span-8">
          {faqs.map(({ id, topic, question, answer, isPlaceholder }) => (
            <AccordionItem key={id} value={id}>
              <AccordionTrigger className="gap-6 py-5 text-lg">
                <span>
                  <span className="block text-sm font-normal text-muted-foreground">{topic}</span>
                  {question}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base">
                {isPlaceholder ? (
                  <PlaceholderNote>{answer}</PlaceholderNote>
                ) : (
                  <p className="max-w-prose text-pretty">{answer}</p>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>
    </>
  );
}
