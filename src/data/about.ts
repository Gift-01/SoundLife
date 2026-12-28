import type { AboutContent } from "@/types/content";

/**
 * What the homepage says about the company: introduction and facts in "Inside Lifesound", and
 * philosophy and founder in "Meet the Engineer". That section always shows; fill in founder (name,
 * role and a short biography) and add the portrait (lib/home-images.ts) to complete it. The
 * background, mission, vision and clients fields are not shown anywhere at present.
 */
export const about: AboutContent = {
  introduction:
    "We mix and master music, engineer live events, record performances in multitrack, and help organisations plan and set up their sound systems. Our clients include the people on stage, the people behind the desk and the people responsible for the building.",
  facts: [
    { label: "Where we work", text: "With clients in Nigeria and internationally." },
    { label: "Turnaround", text: "Typically 5 business days per song for a standard mix or master." },
    { label: "What you receive", text: "WAV and MP3 copies, with standard stems." },
    { label: "Before we start", text: "A written quote. Nothing is booked until you approve it." },
  ],
  background: [],
  mission: null,
  vision: null,
  philosophy: {
    statement:
      "Good sound is a set of decisions, each made for a reason. These are the ones that guide ours.",
    principles: [
      {
        title: "Start from the brief",
        text: "A song, an event and a building each need something different, so the work begins by understanding which one this is.",
      },
      {
        title: "Precision in service of the feeling",
        text: "Gain, EQ and system tuning exist to carry the performance, not to show off.",
      },
      {
        title: "It has to hold up everywhere",
        text: "A master should translate from phones to large systems, and a room should sound right from the front row to the back.",
      },
      {
        title: "Say what you will deliver",
        text: "Written quotes, published turnarounds and a revision policy, so expectations are set before work starts.",
      },
    ],
  },
  // TODO: placeholder text. Replace the name, role and biography before launch.
  founder: {
    name: "Engineer Name",
    role: "Founder and Lead Engineer",
    biography: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
    ],
    technicalExperience: [],
  },
  clients: [],
};
