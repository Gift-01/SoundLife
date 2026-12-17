import type { Service } from "@/types/content";

export const services: Service[] = [
  {
    id: "mixing-mastering",
    title: "Music Mixing and Mastering",
    summary: "Turn finished recordings into a balanced, release-ready record.",
    description:
      "We take your recorded tracks and shape them into one clear picture: vocals that sit where they should, instruments with their own space, and a master that holds together on phones, cars and large systems.",
    capabilities: [
      "Stereo mixing",
      "Vocal mixing",
      "Instrumental balancing",
      "Audio processing",
      "Stereo mastering",
    ],
    deliverables: ["Stereo mix of each song", "Stereo master of each song"],
    benefits: [
      "Vocals stay clear without losing the weight of the music",
      "Songs sound consistent from one speaker to the next",
    ],
    image: null,
    acceptsAudio: true,
  },
  {
    id: "live-sound",
    title: "Live Sound Reinforcement",
    summary: "Front-of-house and monitor engineering for concerts, services and events.",
    description:
      "We run the sound so the people on stage can perform and the people in the room can hear. That covers the console, the monitors and the tuning of the system for the space.",
    capabilities: [
      "Front-of-house and monitor mixing",
      "Digital console operation",
      "Live event audio management",
      "Sound system optimisation",
    ],
    deliverables: ["Engineer-operated sound for the event", "Sound check and system tuning"],
    benefits: [
      "Speech and vocals the whole room can follow",
      "Performers hear what they need on stage",
    ],
    image: null,
    acceptsAudio: false,
  },
  {
    id: "live-recording",
    title: "Live Multitrack Recording",
    summary: "Capture every source separately, ready for post-production.",
    description:
      "We record each microphone and instrument on its own track during the performance, so the energy of the room is kept and every part can still be mixed properly afterwards.",
    capabilities: [
      "Live session recording",
      "Multitrack recording",
      "Session preparation",
      "Post-production",
    ],
    deliverables: ["Multitrack session of the performance", "Post-production where requested"],
    benefits: [
      "Balance can be refined after the event",
      "One performance can become an audio or video release",
    ],
    image: null,
    acceptsAudio: true,
  },
  {
    id: "audio-systems",
    title: "Audio Systems Consultation and Installation",
    summary: "Plan, specify and set up a sound system that suits your space.",
    description:
      "We help churches, venues and organisations choose the right equipment, coordinate its installation and configure it so that the system works well in the room it was bought for.",
    capabilities: [
      "Audio system planning",
      "Equipment recommendations",
      "Installation coordination",
      "System configuration and optimisation",
      "Technical consultation",
    ],
    deliverables: ["System plan and equipment recommendations", "Configured and tuned system"],
    benefits: ["Money goes to equipment the room needs", "Even coverage for the whole audience"],
    image: null,
    acceptsAudio: false,
  },
];

export function getService(id: string) {
  return services.find((service) => service.id === id);
}
