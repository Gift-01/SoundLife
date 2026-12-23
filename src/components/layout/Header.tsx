import { ButtonLink } from "@/components/layout/ButtonLink";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/layout/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { NavLinks } from "@/components/layout/NavLinks";
import { primaryAction } from "@/data/site";

/** Sticky. The hairline under it appears once the page scrolls (header-scrolled in globals.css). */
export function Header() {
  return (
    <header className="header-scrolled sticky top-0 z-40 border-b bg-background">
      <Container className="flex h-16 items-center justify-between gap-6 lg:h-18">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <NavLinks className="flex gap-1" />
        </nav>
        <div className="flex items-center gap-2">
          <ButtonLink
            href={primaryAction.href}
            size="sm"
            className="hidden min-[400px]:inline-flex lg:h-11"
          >
            {primaryAction.label}
          </ButtonLink>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
