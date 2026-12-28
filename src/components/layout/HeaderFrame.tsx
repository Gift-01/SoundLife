"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

/**
 * The header's outer element. On the homepage it floats over the full-height hero, transparent
 * with light text, and turns solid once the page scrolls. Every other page keeps the sticky,
 * solid header. The line underneath is always there: --divider is dark on light surfaces and light
 * over the hero (globals.css).
 */
export function HeaderFrame({ children }: { children: React.ReactNode }) {
  const isHome = usePathname() === "/";
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    if (!isHome) return;
    // React skips the render when the value has not changed, so this runs cheaply on scroll.
    const update = () => setIsAtTop(window.scrollY < 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [isHome]);

  const isOverlay = isHome && isAtTop;

  return (
    <header
      className={cn(
        "top-0 z-40 border-b border-divider transition-[background-color,color,border-color] duration-300",
        isHome ? "fixed inset-x-0" : "sticky",
        isOverlay ? "header-overlay" : "bg-background/95 backdrop-blur-md",
      )}
    >
      {children}
    </header>
  );
}
