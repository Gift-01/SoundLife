import { ButtonLink } from "@/components/layout/ButtonLink";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/layout/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { NavLinks } from "@/components/layout/NavLinks";

export function Header() {
  return (
    <header className="dark sticky top-0 z-40 border-b bg-background text-foreground">
      <Container className="flex h-18 items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <NavLinks className="flex gap-1" linkClassName="min-h-11 px-3 text-[0.9375rem]" />
        </nav>
        <div className="flex items-center gap-2">
          <ButtonLink href="/booking" className="hidden h-11 px-5 sm:inline-flex">
            Book a Service
          </ButtonLink>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
