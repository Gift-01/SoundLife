import type { AboutContent } from "@/types/content";

/**
 * The About page content. Fill in a field once Lifesound has supplied or approved it; its section
 * then appears on the page. Photographs go in siteImages (data/site.ts): "about" sits beside the
 * background and "founder" beside the founder profile.
 *
 * Still needed (shown as placeholders only when running the site locally):
 * - background: when and how the company started, why, and how it has grown.
 * - mission and vision: approved statements.
 * - founder: name, role, a short biography, and technical experience.
 * - clients: names of clients who have agreed to be listed.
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
