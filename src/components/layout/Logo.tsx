import Image from "next/image";
import Link from "next/link";

import { site } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * The official logo, straight from the supplied file. Its cyan is too light for off-white or white, so
 * place it on dark surfaces only. Set the size with a height class; the width follows.
 */
export function Logo({ className = "h-8 lg:h-10" }: { className?: string }) {
  return (
    <Link href="/" aria-label={`${site.name}, home`} className="inline-flex min-h-11 shrink-0 items-center">
      <Image
        src="/images/brand/lifesound-logo.png"
        alt=""
        width={228}
        height={48}
        loading="eager"
        className={cn("w-auto max-w-none", className)}
      />
    </Link>
  );
}
