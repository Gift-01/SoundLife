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
  isPlaceholder: boolean;
};

export type PolicySection = {
  heading: string;
  paragraphs?: string[];
  points?: { label?: string; text: string }[];
  note?: string;
};

export type Policy = {
  path: string;
  title: string;
  summary: string;
  sections: PolicySection[];

  status: "outline" | "pending" | "approved";
};

/**
 * The About page. Every field that needs facts from Lifesound is null or empty until supplied;
 * the page shows a section only once its content exists.
 */
export type AboutContent = {
  /** One sentence on what the company does. Also used on the homepage. */
  introduction: string;
  /** How and why the company started and how it has grown, as short paragraphs. */
  background: string[];
  mission: string | null;
  vision: string | null;
  philosophy: { statement: string; principles: { title: string; text: string }[] };
  founder: {
    name: string;
    role: string;
    biography: string[];
    /** Training, roles, and the consoles, software and systems they work with. */
    technicalExperience: string[];
  } | null;
  /** Only clients who have agreed to be named. */
  clients: { name: string; url?: string }[];
};
