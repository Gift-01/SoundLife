import { ButtonLink } from "@/components/layout/ButtonLink";
import { Container } from "@/components/layout/Container";
import { HeaderFrame } from "@/components/layout/HeaderFrame";
import { Logo } from "@/components/layout/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { NavLinks } from "@/components/layout/NavLinks";
import { primaryAction } from "@/data/site";

/** The one header, rendered by the root layout on every page. */
export function Navbar() {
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
            className="hidden min-[440px]:inline-flex"
          >
            {primaryAction.label}
          </ButtonLink>
          <MobileNav />
        </div>
      </Container>
    </HeaderFrame>
  );
}
