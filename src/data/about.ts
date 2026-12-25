import type { AboutContent } from "@/types/content";

/**
 * What the homepage's "Inside Lifesound" section says about the company. Once founder is filled in
 * (name, role and a short biography), that section becomes "Meet the engineer", with the portrait
 * from siteImages.founder in data/site.ts. The background, mission, vision and clients fields are
 * not shown anywhere at present.
 */
export const about: AboutContent = {
  introduction:
    "We mix and master music, engineer live events, record performances in multitrack, and help organisations plan and set up their sound systems. Our clients include the people on stage, the people behind the desk and the people responsible for the building.",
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
  founder: null,
  clients: [],
};
