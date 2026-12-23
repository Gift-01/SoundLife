"use client";

import { useEffect, useState } from "react";
import { Play } from "lucide-react";

import { Button } from "@/components/ui/button";

/** Contacts YouTube only after the visitor asks for the video. */
export function ProjectVideo({ youtubeId, title }: { youtubeId: string; title: string }) {
  const [isOpen, setIsOpen] = useState(false);

  // Next.js keeps visited pages in memory, so remove the video when the visitor leaves.
  useEffect(() => () => setIsOpen(false), []);

  if (!isOpen) {
    return (
      <Button
        type="button"
        variant="outline"
        className="mt-4 h-11 self-start px-4 text-base"
        aria-label={`Watch video: ${title}`}
        onClick={() => setIsOpen(true)}
      >
        <Play aria-hidden="true" />
        Watch video
      </Button>
    );
  }

  return (
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`}
      title={`Video: ${title}`}
      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
      className="mt-4 aspect-video w-full rounded-lg"
    />
  );
}
