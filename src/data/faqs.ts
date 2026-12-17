import { includedRevisions } from "@/data/policies";
import type { Faq } from "@/types/content";

export const faqs: Faq[] = [
  {
    id: "mixing-vs-mastering",
    topic: "Mixing and mastering",
    question: "What is the difference between mixing and mastering?",
    answer:
      "Mixing balances the separate tracks of a song, such as vocals, drums and keys, into one stereo file. Mastering is the final step: it refines that stereo file so that it translates well across speakers and sits consistently beside your other songs.",
    isPlaceholder: false,
  },
  {
    id: "file-formats",
    topic: "Audio files",
    question: "Which audio files can I select on the booking form?",
    answer:
      "The form accepts MP3 and WAV files and lets you listen to them before you continue. WAV is the better choice for mixing and mastering because MP3 discards some of the audio to save space.",
    isPlaceholder: false,
  },
  {
    id: "preparing-files",
    topic: "Audio files",
    question: "How should I prepare my files for mixing?",
    answer:
      "Send consolidated files that are clearly labelled and free of clipping. Include a rough mix and at least two reference tracks, so we know the direction you want.",
    isPlaceholder: false,
  },
  {
    id: "turnaround",
    topic: "Project turnaround",
    question: "How long does a project take?",
    answer:
      "Mixing and mastering typically take 5 business days per song, counted from the day we have all your files and the deposit. The Mix + Master Bundle has a 7-day waiting period before work starts. Express work starts after 24 hours and takes 2 to 3 working days per song.",
    isPlaceholder: false,
  },
  {
    id: "revisions",
    topic: "Revisions",
    question: "How many revisions are included?",
    answer:
      includedRevisions === null
        ? "The number of included revisions is being confirmed."
        : `Each project includes ${includedRevisions} rounds of revisions. Ask for them within 7 days of receiving the first mix. Further revisions are $50 each.`,
    isPlaceholder: includedRevisions === null,
  },
  {
    id: "booking",
    topic: "Booking",
    question: "What is the difference between a quotation and an instant booking?",
    answer:
      "Request a quotation when the price depends on your project. Instant booking is for packages with a fixed price. Both use the same form, and neither takes payment on this website.",
    isPlaceholder: false,
  },
  {
    id: "payments",
    topic: "Payments",
    question: "How and when do I pay?",
    answer:
      "A deposit is needed before work begins. You then receive preview versions to review, and the remaining balance is due once you are happy with the result. Final files are delivered after full payment.",
    isPlaceholder: false,
  },
  {
    id: "live-sound",
    topic: "Live sound",
    question: "What should I share when asking about live sound for an event?",
    answer:
      "The date, the venue, the expected audience size, who is performing, and what sound equipment is already there. If you have a stage plan or input list, mention that too.",
    isPlaceholder: false,
  },
  {
    id: "consultation",
    topic: "Audio systems",
    question: "Can you advise us before we buy any equipment?",
    answer:
      "Yes. System planning and equipment recommendations are part of our consultation service. Tell us about the room, how it is used, and any equipment you want to keep.",
    isPlaceholder: false,
  },
];
