import { LoaderCircle, Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";

type PlayButtonProps = {
  isPlaying: boolean;
  isLoading: boolean;
  /** Names what plays, such as "demonstration track, mix version". */
  label: string;
  onClick: () => void;
  size?: "default" | "sm";
};

/** Charcoal circle; a copper ring shows while it plays. */
export function PlayButton({ isPlaying, isLoading, label, onClick, size = "default" }: PlayButtonProps) {
  const Icon = isLoading ? LoaderCircle : isPlaying ? Pause : Play;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${isPlaying ? "Pause" : "Play"} ${label}`}
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-shadow",
        size === "default" ? "size-12" : "size-11",
        isPlaying && "ring-2 ring-copper ring-offset-2 ring-offset-card",
      )}
    >
      <Icon
        aria-hidden="true"
        className={cn(
          "size-5",
          isLoading ? "animate-spin" : "fill-current",
          !isPlaying && !isLoading && "translate-x-px",
        )}
      />
      {isLoading && <span className="sr-only">Loading</span>}
    </button>
  );
}
