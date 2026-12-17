import type { Policy, PolicySection } from "@/types/content";

/**
 * The supplied documents disagree: the Refund policy says 3 revisions and the Terms say 2.
 * Set the confirmed number here. The revision text then appears on every policy page.
 */
export const includedRevisions = null as number | null;

const REVISIONS_NOTE = "The number of included revisions is being confirmed.";
const revisionStatus = includedRevisions === null ? "pending" : "approved";

const deliverables: PolicySection = {
  heading: "Services and deliverables",
  points: [
    {
      label: "Scope of work",
      text: "The Studio will provide professional mixing and/or mastering services as agreed upon in the initial project booking.",
    },
    {
      label: "Final deliverables",
      text: "Upon full payment, the Client will receive a Master Pack containing WAV copies for distribution, MP3s, and standard stems. Additional formats must be requested in advance and may incur extra fees.",
    },
    {
      label: "Storage",
      text: "The Studio will archive project files for 90 days post-completion. The Studio is not responsible for data loss after this period.",
    },
  ],
};

const turnaround: PolicySection = {
  heading: "Turnaround time",
  points: [
    {
      text: "Standard turnaround is typically 5 business days per song, starting from the date all files are correctly received and the deposit is paid.",
    },
    {
      text: "If any post-production files are to be delivered after the initial set of files is submitted, mixing will begin only after those files have been received.",
    },
    {
      text: "The Standard Mix and Master Bundle includes a 7-day waiting period from the time files are submitted and the deposit is secured before work commences.",
    },
    {
      text: "Emergency Express services are available at $400 per song. Express service includes a 24-hour waiting period from the time files are submitted and the deposit is secured, followed by 2-3 working days per song.",
    },
  ],
};

const revisions: PolicySection = {
  heading: "Revisions",
  note: includedRevisions === null ? REVISIONS_NOTE : undefined,
  points: [
    ...(includedRevisions === null
      ? []
      : [
          {
            label: "Included revisions",
            text: `Each project includes ${includedRevisions} rounds of revisions at no extra cost.`,
          },
        ]),
    {
      label: "Revision window",
      text: "Revision requests must be submitted within 7 days of receiving the initial mix.",
    },
    {
      label: "Out of scope",
      text: "Revisions do not include structural changes to the arrangement or new recordings. Subsequent revisions will be billed at $50.",
    },
  ],
};

const revisionScope: PolicySection = {
  heading: "Revision policy",
  note: includedRevisions === null ? REVISIONS_NOTE : undefined,
  paragraphs: [
    ...(includedRevisions === null
      ? []
      : [`Each project includes up to ${includedRevisions} review versions or revisions.`]),
    "Revisions are intended to refine the agreed direction of the song and address feedback within the original project scope.",
    "Revisions do not include a complete restart of the project or a major change in the original creative direction. Additional revisions beyond those included may attract additional charges.",
  ],
};

type PolicyId = "terms" | "privacy" | "refunds" | "revisions" | "delivery";

export const policies: Record<PolicyId, Policy> = {
  terms: {
    path: "/terms",
    title: "Terms and Conditions",
    summary: "The terms that apply to mixing and mastering projects.",
    status: revisionStatus,
    sections: [
      deliverables,
      {
        heading: "Client responsibilities (preparation)",
        points: [
          {
            label: "Track length",
            text: "The price per track is for songs up to 10 minutes long. Songs over 10 minutes will incur an additional cost of $20 per minute beyond the 10-minute mark.",
          },
          {
            label: "Maximum runtime",
            text: "Songs 20 minutes or longer will be charged as two separate songs, with each portion subject to the applicable runtime costs.",
          },
          {
            label: "File submission",
            text: "The Client must provide consolidated files that are clearly labelled and free of clipping.",
          },
          {
            label: "Project specifications",
            text: "Please include a rough mix and at least two reference tracks to guide the sonic direction.",
          },
          {
            label: "Changes to stems",
            text: "Once mixing has commenced, replacement audio files, such as a new vocal take, will incur an additional administrative fee of $10 per file.",
          },
        ],
      },
      turnaround,
      revisions,
      {
        heading: "Credits and royalties",
        points: [
          {
            label: "Credit",
            text: "The Client agrees to list the Studio/Engineer in the credits of the digital and physical release, for example, “Mixed by Lifesound Studio.”",
          },
          {
            label: "Royalties",
            text: "Unless otherwise negotiated, the Studio does not claim ownership of the underlying composition or performance royalties.",
          },
        ],
      },
      {
        heading: "Confidentiality",
        paragraphs: [
          "The Studio will not share, leak, or distribute any Client audio or intellectual property to third parties without express written consent.",
        ],
      },
    ],
  },
  privacy: {
    path: "/privacy",
    title: "Privacy Policy",
    summary: "How Lifesound Productions handles personal information.",
    status: "outline",
    sections: [
      { heading: "Information collected", note: "This will explain what is collected and why." },
      { heading: "How it is used", note: "This will explain what the information is used for." },
      { heading: "Audio files", note: "This will explain how client recordings are stored." },
      { heading: "Sharing", note: "This will explain whether information is shared, and with whom." },
      { heading: "Your rights", note: "This will explain how to ask for access or deletion." },
    ],
  },
  refunds: {
    path: "/refund-policy",
    title: "Refund and Cancellation Policy",
    summary: "How deposits, final payments, refunds and cancellations work.",
    status: revisionStatus,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Lifesound Productions provides digital audio services including mixing, mastering, recording, and related music production services. Because these services are customized and delivered digitally, all payments are governed by the terms in this policy.",
        ],
      },
      {
        heading: "Deposit policy",
        paragraphs: [
          "A deposit is required before any project begins. Once work has started, the deposit is non-refundable because studio time, technical resources, and project scheduling are committed immediately.",
        ],
      },
      revisionScope,
      {
        heading: "Final balance",
        paragraphs: [
          "Clients are provided with preview (review) versions of their project during the revision stage. These versions are shared strictly for evaluation and feedback purposes only.",
          "If the client is satisfied with the work, the remaining balance becomes payable, after which the final mastered files will be delivered.",
          "If the client is not satisfied after the revision stage, they are not obligated to proceed with the final payment. By engaging our services, the client agrees that usage rights to the audio are only granted upon full payment of the agreed project fee. If the final payment is not made:",
        ],
        points: [
          {
            text: "All preview/review files provided remain the intellectual property of Lifesound Productions and are not licensed for use.",
          },
          {
            text: "The client is strictly prohibited from using, distributing, publishing, uploading, or commercially exploiting any preview/review versions of the work.",
          },
          {
            text: "Final mastered files are only delivered after full payment has been received.",
          },
        ],
      },
      {
        heading: "Full upfront payments",
        paragraphs: [
          "Some clients may choose to pay the full project amount upfront before work begins. By doing so, the client acknowledges and agrees that the payment is non-refundable, since work begins immediately and resources are allocated to the project.",
        ],
      },
      {
        heading: "Refunds",
        paragraphs: [
          "Deposits are non-refundable once work has started. No refunds are issued after final approval, final payment, and delivery of completed files.",
          "Full upfront payments are also non-refundable.",
        ],
      },
      {
        heading: "Cancellations",
        paragraphs: [
          "A client may cancel a project before work begins. If work has not yet started, any amount paid beyond a committed non-refundable booking amount may be reviewed for refund at our discretion.",
          "Once work has started, cancellations do not qualify for a refund of the deposit.",
        ],
      },
      {
        heading: "Disputes",
        paragraphs: [
          "We encourage all clients to raise concerns during the review stage so they can be addressed promptly and fairly. Our aim is always to resolve issues directly through communication and revisions within the agreed project scope.",
          "Clients are encouraged to contact us before initiating a chargeback or external dispute.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "For any questions about this Refund and Cancellation Policy, please contact Lifesound Productions customer care using the contact information provided on our website.",
        ],
      },
    ],
  },
  revisions: {
    path: "/revision-policy",
    title: "Revision Policy",
    summary: "What you can ask us to change, and when.",
    status: revisionStatus,
    sections: [revisions, { ...revisionScope, heading: "What revisions are for", note: undefined }],
  },
  delivery: {
    path: "/delivery-policy",
    title: "Project Delivery Policy",
    summary: "When your project will be ready and what you will receive.",
    status: "approved",
    sections: [turnaround, deliverables],
  },
};
