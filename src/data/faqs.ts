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
    id: "turnaround",
    topic: "Project turnaround",
    question: "How long does a project take?",
    answer: "Turnaround times for each service will be added here once confirmed.",
    isPlaceholder: true,
  },
  {
    id: "revisions",
    topic: "Revisions",
    question: "How many revisions are included?",
    answer: "The revision policy will be added here once confirmed.",
    isPlaceholder: true,
  },
  {
    id: "booking",
    topic: "Booking",
    question: "What is the difference between a quotation and an instant booking?",
    answer:
      "Request a quotation when the price depends on your project. Instant booking is for packages with a fixed price. Both use the same form, and neither asks for payment.",
    isPlaceholder: false,
  },
  {
    id: "payments",
    topic: "Payments",
    question: "How and when do I pay?",
    answer: "Payment methods and terms will be added here once confirmed.",
    isPlaceholder: true,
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
