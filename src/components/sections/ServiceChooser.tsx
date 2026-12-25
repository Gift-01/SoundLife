import { ArrowRight } from "lucide-react";

import { services } from "@/data/services";
import type { ServiceId } from "@/types/content";

/** The situation each service answers, so visitors can choose by need rather than by name. */
const situations: Record<ServiceId, string> = {
  "mixing-mastering": "You have recorded songs to finish",
  "live-sound": "You are running an event or service",
  "live-recording": "You want a live performance captured to mix later",
  "audio-systems": "You are equipping or improving a building",
};

/** Short names for the mobile jump links. */
const shortNames: Record<ServiceId, string> = {
  "mixing-mastering": "Mixing & Mastering",
  "live-sound": "Live Sound",
  "live-recording": "Multitrack Recording",
  "audio-systems": "Audio Systems",
};

/**
 * "Which service do I need?": each situation links to its service section. It stays in view
 * beside the services on desktops.
 */
export function ServiceChooser({ className }: { className?: string }) {
  return (
    <div className={className}>
      <nav aria-labelledby="chooser-heading" className="lg:sticky lg:top-28">
        <h2 id="chooser-heading" className="text-label text-muted-foreground">
          Which service do I need?
        </h2>
        <ul className="mt-4 border-t">
          {services.map(({ id, title }) => (
            <li key={id} className="border-b">
              <a href={`#${id}`} className="group flex items-start justify-between gap-4 py-4">
                <span>
                  <span className="block text-[0.9375rem] text-muted-foreground">
                    {situations[id]}
                  </span>
                  <span className="mt-1 block font-medium group-hover:underline group-hover:decoration-copper group-hover:underline-offset-4">
                    {title}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-y-0.5 group-hover:rotate-90"
                />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

/**
 * A row of short links that stays under the header on phones and tablets, so visitors can jump
 * between services on a long page. Place it as the first child of the element holding the
 * services, so it stays in view while they scroll past.
 */
export function ServiceJumpLinks() {
  return (
    <nav
      aria-label="Jump to a service"
      className="sticky top-16 z-30 -mx-5 overflow-x-auto border-y bg-background/95 backdrop-blur-sm sm:-mx-6 md:-mx-8 lg:hidden"
    >
      <ul className="flex w-max gap-1 px-5 py-2 sm:px-6 md:px-8">
        {services.map(({ id }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="inline-flex h-9 items-center rounded-full border px-3.5 text-sm font-medium whitespace-nowrap hover:border-copper"
            >
              {shortNames[id]}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
