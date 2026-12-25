import { ButtonLink } from "@/components/layout/ButtonLink";
import { Container } from "@/components/layout/Container";
import { HeaderFrame } from "@/components/layout/HeaderFrame";
import { Logo } from "@/components/layout/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { NavLinks } from "@/components/layout/NavLinks";
import { primaryAction } from "@/data/site";

/**
 * Sticky, with a hairline that appears once the page scrolls (header-scrolled in globals.css).
 * On the homepage it floats over the hero instead (HeaderFrame).
 */
export function Header() {
  return (
    <HeaderFrame>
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
    </HeaderFrame>
  );
}
