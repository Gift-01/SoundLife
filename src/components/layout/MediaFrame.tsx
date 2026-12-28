import Image from "next/image";

import { cn } from "@/lib/utils";
import type { SiteImage } from "@/types/content";

type MediaFrameProps = {
  /** The photograph. When null, the fallback fills the same frame, so adding one later changes no layout. */
  image: SiteImage | null;
  fallback: React.ReactNode;
  /** Sizing classes for the frame, such as aspect ratios per breakpoint. */
  className?: string;
  sizes: string;
  /** For the image at the top of the page (the LCP element). */
  isPriority?: boolean;
  /** Drawn over the photograph, such as a caption card. Not shown with the fallback. */
  overlay?: React.ReactNode;
};

/** A rounded frame that holds a photograph, or a stand-in until one is supplied. */
export function MediaFrame({
  image,
  fallback,
  className,
  sizes,
  isPriority = false,
  overlay,
}: MediaFrameProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-2xl bg-muted", className)}>
      {image ? (
        <>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            preload={isPriority}
            loading={isPriority ? "eager" : undefined}
            className="object-cover"
          />
          {overlay}
        </>
      ) : (
        fallback
      )}
    </div>
  );
}
