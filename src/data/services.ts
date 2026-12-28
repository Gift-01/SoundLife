import type { Service } from "@/types/content";

export const services: Service[] = [
  {
    id: "mixing-mastering",
    title: "Music Mixing and Mastering",
    shortTitle: "Mixing & Mastering",
    situation: "You have recorded songs to finish",
    summary: "Turn finished recordings into a balanced, release-ready record.",
    description:
      "We take your recorded tracks and shape them into one clear picture: vocals that sit where they should, instruments with their own space, and a master that holds together on phones, cars and large systems.",
    capabilities: [
      "Stereo music mixing",
      "Vocal mixing",
      "Instrumental balancing",
      "Advanced vocal processing",
      "EQ and dynamics processing",
      "Spatial effects and depth enhancement",
      "Stereo mastering",
      "Project revisions",
    ],
    deliverables: [
      "WAV copies for distribution",
      "MP3 copies",
      "Standard stems",
    ],
    benefits: [
      "Vocals stay clear without losing the weight of the music",
      "Songs sound consistent from one speaker to the next",
    ],
    audience: "Recording artists, musicians, producers and labels with recorded songs to finish.",
    quoteChecklist: null,
    // Set by each package in data/pricing.ts.
    deliveryTime: null,
    image: null,
    acceptsAudio: true,
  },
  {
    id: "live-sound",
    title: "Live Sound Reinforcement",
    shortTitle: "Live Sound",
    situation: "You are running an event or service",
    summary: "Front-of-house and monitor engineering for concerts, services and events.",
    description:
      "We run the sound so the people on stage can perform and the people in the room can hear. That covers the console, the monitors and the tuning of the system for the space.",
    capabilities: [
      "Front-of-house mixing",
      "Monitor mixing",
      "Digital console operation",
      "Live event audio management",
      "Stage audio coordination",
      "Sound system optimisation",
      "Live production support",
    ],
    deliverables: ["Engineer-operated sound for the event", "Sound check and system tuning"],
    benefits: [
      "Speech and vocals the whole room can follow",
      "Performers hear what they need on stage",
    ],
    audience: "Churches, event organisers, production companies and organisations running live events.",
    // A draft for Lifesound to confirm.
    quoteChecklist: [
      "The date, start time and length of the event",
      "The venue and the approximate audience size",
      "The type of event and who will be performing or speaking",
      "The sound equipment already available at the venue",
    ],
    deliveryTime: null,
    image: null,
    acceptsAudio: false,
  },
  {
    id: "live-recording",
    title: "Live Multitrack Recording",
    shortTitle: "Multitrack Recording",
    situation: "You want a live performance captured to mix later",
    summary: "Capture every source separately, ready for post-production.",
    description:
      "We record each microphone and instrument on its own track during the performance, so the energy of the room is kept and every part can still be mixed properly afterwards.",
    capabilities: [
      "Live session recording",
      "Multitrack recording",
      "Session preparation",
      "Recording management",
      "Audio editing",
      "Post-production mixing",
    ],
    deliverables: ["Multitrack session of the performance", "Post-production where requested"],
    benefits: [
      "Balance can be refined after the event",
      "One performance can become an audio or video release",
    ],
    audience: "Artists, churches and event organisers who want a live performance captured to mix or release later.",
    // A draft for Lifesound to confirm.
    quoteChecklist: [
      "The date and venue of the performance",
      "The number of performers, instruments and microphones",
      "What the recording is for, such as a release, a video or an archive",
      "Whether you also want the recording mixed afterwards",
    ],
    deliveryTime: null,
    image: null,
    acceptsAudio: true,
  },
  {
    id: "audio-systems",
    title: "Audio Systems Consultation and Installation",
    shortTitle: "Audio Systems",
    situation: "You are equipping or improving a building",
    summary: "Plan, specify and set up a sound system that suits your space.",
    description:
      "We help churches, venues and organisations choose the right equipment, coordinate its installation and configure it so that the system works well in the room it was bought for.",
    capabilities: [
      "Audio system design consultation",
      "Equipment recommendations",
      "Audio system planning",
      "Sound system installation coordination",
      "System configuration",
      "Audio system optimisation",
      "Technical training and support",
    ],
    deliverables: ["System plan and equipment recommendations", "Configured and tuned system"],
    benefits: ["Money goes to equipment the room needs", "Even coverage for the whole audience"],
    audience: "Churches, venues, businesses and organisations equipping or improving a building.",
    // A draft for Lifesound to confirm.
    quoteChecklist: [
      "The type of building and how the space is used",
      "The approximate room size and audience",
      "Your current equipment and what is not working",
      "A budget range, if you have one",
    ],
    deliveryTime: null,
    image: null,
    acceptsAudio: false,
  },
];

export function getService(id: string) {
  return services.find((service) => service.id === id);
}
