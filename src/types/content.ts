/** @format */

export type SiteImage = {
	src: string;
	alt: string;
};

export type ServiceId = 'mixing-mastering' | 'live-sound' | 'live-recording' | 'audio-systems';

export type Service = {
	id: ServiceId;
	title: string;
	/** For places with little room, such as the footer and the jump links. */
	shortTitle: string;
	/** The situation the service answers, so visitors can choose by need rather than by name. */
	situation: string;
	summary: string;
	description: string;
	capabilities: string[];
	deliverables: string[];
	benefits: string[];
	/** Who the service is usually for, in one line. Helps visitors choose between services. */
	audience: string;
	/** For quoted services: what to have ready when requesting a quote. null for fixed-price services. */
	quoteChecklist: string[] | null;
	/** null when it is set by the packages (fixed-price services) or agreed for each project. */
	deliveryTime: string | null;
	image: SiteImage | null;
	acceptsAudio: boolean;
};

export type ProjectCategory =
	| 'Mixing'
	| 'Mastering'
	| 'Live Recording'
	| 'Live Sound'
	| 'Audio Systems';

export type Project = {
	id: string;
	title: string;
	artist: string;
	category: ProjectCategory;
	description: string;
	credits: { role: string; name: string }[];
	artwork: SiteImage | null;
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
	status: 'outline' | 'pending' | 'approved';
};

export type AboutContent = {
	introduction: string;
	/** Short practical facts about working with the studio. */
	facts: { label: string; text: string }[];
	background: string[];
	mission: string | null;
	vision: string | null;
	philosophy: { statement: string; principles: { title: string; text: string }[] };
	founder: {
		name: string;
		role: string;
		biography: string[];
		technicalExperience: string[];
	} | null;
	/** Only clients who have agreed to be named. */
	clients: { name: string; url?: string }[];
};
