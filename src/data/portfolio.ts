import { SAMPLE_DURATION_SECONDS, waveforms } from "@/data/waveforms";
import type { Project, ProjectCategory } from "@/types/content";

export const projectCategories: ProjectCategory[] = [
  "Mixing",
  "Mastering",
  "Live Recording",
  "Live Sound",
  "Audio Systems",
];

const sampleCredits = [{ role: "Engineer", name: "To be added" }];

const sampleAudio = (file: string) => ({
  src: `/audio/${file}.wav`,
  durationSeconds: SAMPLE_DURATION_SECONDS,
});

/**
 * Sample projects. The audio was generated for this website and is not client work.
 * Replace each entry with a real project and set isPlaceholder to false.
 */
export const projects: Project[] = [
  {
    id: "sample-mix",
    title: "Sample Mix",
    artist: "Artist to be added",
    category: "Mixing",
    description: "Shows how a mixing project will appear, with drums, bass, keys and lead together.",
    credits: sampleCredits,
    artwork: null,
    waveform: waveforms.sampleMix,
    audio: sampleAudio("sample-mix"),
    links: [],
    youtubeId: null,
    date: null,
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "sample-master",
    title: "Sample Master",
    artist: "Artist to be added",
    category: "Mastering",
    description: "The same piece with a louder, denser finish, as a mastering project would have.",
    credits: sampleCredits,
    artwork: null,
    waveform: waveforms.sampleMaster,
    audio: sampleAudio("sample-master"),
    links: [],
    youtubeId: null,
    date: null,
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "sample-live-recording",
    title: "Sample Live Recording",
    artist: "Artist to be added",
    category: "Live Recording",
    description: "Shows how a live session will appear, with keys, bass and lead in a larger space.",
    credits: sampleCredits,
    artwork: null,
    waveform: waveforms.sampleLiveRecording,
    audio: sampleAudio("sample-live-recording"),
    links: [],
    youtubeId: null,
    date: null,
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "sample-live-sound",
    title: "Sample Live Sound",
    artist: "Event to be added",
    category: "Live Sound",
    description: "Shows how an event will appear, with a short drum and bass excerpt.",
    credits: sampleCredits,
    artwork: null,
    waveform: waveforms.sampleLiveSound,
    audio: sampleAudio("sample-live-sound"),
    links: [],
    youtubeId: null,
    date: null,
    featured: false,
    isPlaceholder: true,
  },
  {
    id: "sample-audio-system",
    title: "Sample Audio System",
    artist: "Venue to be added",
    category: "Audio Systems",
    description: "Shows how an installation will appear. Projects like this have no audio preview.",
    credits: sampleCredits,
    artwork: null,
    waveform: waveforms.keys,
    audio: null,
    links: [],
    youtubeId: null,
    date: null,
    featured: false,
    isPlaceholder: true,
  },
];
