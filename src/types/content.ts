export type SiteImage = {
  /** Path under public/, such as "/images/studio.jpg". */
  src: string;
  alt: string;
};

export type ServiceId = "mixing-mastering" | "live-sound" | "live-recording" | "audio-systems";

export type Service = {
  id: ServiceId;
  title: string;
  summary: string;
  description: string;
  capabilities: string[];
  deliverables: string[];
  benefits: string[];
  /** Shown instead of the drawn visual once a photograph is available. */
  image: SiteImage | null;
  /** Whether the booking form offers audio file selection. */
  acceptsAudio: boolean;
};

export type ProjectCategory =
  | "Mixing"
  | "Mastering"
  | "Live Recording"
  | "Live Sound"
  | "Audio Systems";

export type Project = {
  id: string;
  title: string;
  artist: string;
  category: ProjectCategory;
  description: string;
  credits: { role: string; name: string }[];
  artwork: SiteImage | null;
  /** Drawn as cover artwork until real artwork is supplied. */
  waveform: number[];
  audio: { src: string; durationSeconds: number } | null;
  externalLink: { label: string; url: string } | null;
  /** ISO date, such as "2026-03-14". */
  date: string | null;
  featured: boolean;
  /** Labels the project as sample content. Set to false for real work. */
  isPlaceholder: boolean;
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  isPlaceholder: boolean;
};

export type Faq = {
  id: string;
  topic: string;
  question: string;
  answer: string;
  /** True while the answer depends on a business policy that is not confirmed. */
  isPlaceholder: boolean;
};

export type Policy = {
  path: string;
  title: string;
  summary: string;
  sections: { heading: string; covers: string }[];
  /** Set to true once the final text is approved, so search engines may index it. */
  approved: boolean;
};
