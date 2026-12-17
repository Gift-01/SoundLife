"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { mainNavigation } from "@/data/site";
import { cn } from "@/lib/utils";

type NavLinksProps = { className?: string; linkClassName?: string; onNavigate?: () => void };

export function NavLinks({ className, linkClassName, onNavigate }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <ul className={className}>
      {mainNavigation.map(({ label, href }) => {
        const isCurrent = pathname === href;
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={isCurrent ? "page" : undefined}
              className={cn(
                "flex items-center font-medium decoration-primary decoration-2 underline-offset-8 hover:underline",
                isCurrent && "underline",
                linkClassName,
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
