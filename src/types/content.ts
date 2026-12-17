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
  deliveryTime: string | null;
  image: SiteImage | null;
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
  /** Streaming and social media pages for the project. */
  links: { label: string; url: string }[];
  youtubeId: string | null;
  date: string | null;
  featured: boolean;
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

export type PolicySection = {
  heading: string;
  paragraphs?: string[];
  points?: { label?: string; text: string }[];
  /** Says what still has to be supplied or confirmed. */
  note?: string;
};

export type Policy = {
  path: string;
  title: string;
  summary: string;
  sections: PolicySection[];
  /**
   * "outline" has no text yet, and "pending" has one detail to confirm.
   * Search engines may index a policy only when it is "approved".
   */
  status: "outline" | "pending" | "approved";
};
