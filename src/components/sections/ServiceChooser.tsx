import { Container } from "@/components/layout/Container";
import { services } from "@/data/services";

/**
 * "Which service do I need?" on desktops: a strip under the page introduction with the situation
 * each service answers, linking to its section. Phones and tablets have ServiceJumpLinks instead.
 */
export function ServiceIndex() {
  return (
    <nav aria-label="Which service do I need?" className="hidden border-t lg:block">
      <Container>
        <ul className="grid grid-cols-4 gap-x-8">
          {services.map(({ id, shortTitle, situation }) => (
            <li key={id}>
              <a href={`#${id}`} className="group block h-full py-7">
                <span className="block font-heading font-semibold decoration-primary underline-offset-4 group-hover:underline">
                  {shortTitle}
                </span>
                <span className="mt-1 block text-[0.9375rem] text-pretty text-muted-foreground">
                  {situation}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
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
      className="sticky top-16 z-30 overflow-x-auto [scrollbar-width:none] border-y bg-background/95 backdrop-blur-sm lg:hidden"
    >
      <ul className="flex w-max gap-2 px-5 py-2 sm:px-6 md:px-8">
        {services.map(({ id, shortTitle }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="inline-flex h-10 items-center rounded-full border px-4 text-sm font-medium whitespace-nowrap hover:border-primary"
            >
              {shortTitle}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
