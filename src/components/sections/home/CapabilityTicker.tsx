import { services } from "@/data/services";

/** Every capability across the four services, once each. Lifesound's own list, not client names. */
const capabilities = [...new Set(services.flatMap(({ capabilities }) => capabilities))];

/**
 * A slow ticker of what Lifesound does. It stands in for a "trusted by" row until there are
 * clients who have agreed to be named. Screen readers get the list once, as a list; the moving
 * copy is hidden from them. It pauses on hover and stays still for reduced motion.
 */
export function CapabilityTicker() {
  return (
    <section aria-labelledby="ticker-heading" className="border-b bg-background py-10 md:py-12">
      <h2 id="ticker-heading" className="text-center text-label text-muted-foreground">
        Studio · Stage · Space
      </h2>
      <div className="mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              className="flex shrink-0 items-center"
            >
              {capabilities.map((item) => (
                <li
                  key={item}
                  className="flex items-center font-heading text-2xl font-semibold tracking-tight whitespace-nowrap text-foreground/35 transition-colors duration-300 hover:text-foreground md:text-[1.75rem]"
                >
                  <span className="px-7 md:px-10">{item}</span>
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-copper/70" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
