"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { mainNavigation } from "@/data/site";
import { cn } from "@/lib/utils";

type NavLinksProps = {
  className?: string;
  /** "bar" marks the current page with a copper rule under it; "list" with a rule beside it. */
  variant?: "bar" | "list";
  onNavigate?: () => void;
};

export function NavLinks({ className, variant = "bar", onNavigate }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <ul className={className}>
      {mainNavigation.map(({ label, href }) => {
        const isCurrent = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={isCurrent ? "page" : undefined}
              className={cn(
                "relative flex items-center transition-colors",
                variant === "bar" &&
                  "min-h-11 px-3 text-[0.9375rem] font-medium after:absolute after:inset-x-3 after:bottom-1.5 after:h-px after:bg-foreground after:opacity-0 after:transition-opacity hover:after:opacity-100 aria-[current=page]:font-semibold aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-copper aria-[current=page]:after:opacity-100",
                variant === "list" &&
                  "min-h-14 font-heading text-2xl font-semibold tracking-tight before:absolute before:top-1/2 before:-left-6 before:h-6 before:w-0.5 before:-translate-y-1/2 before:bg-copper before:opacity-0 aria-[current=page]:before:opacity-100",
              )}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
