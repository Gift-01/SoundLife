"use client";

import { useEffect, useState } from "react";

/**
 * Follows the playback position of an audio element every frame while it plays, so that the
 * playhead moves smoothly. Returns the position in seconds.
 */
export function useAudioPosition(
  getAudio: () => HTMLAudioElement | null,
  isPlaying: boolean,
) {
  const [position, setPosition] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    let frame = requestAnimationFrame(function update() {
      const audio = getAudio();
      if (audio) setPosition(audio.currentTime);
      frame = requestAnimationFrame(update);
    });
    return () => cancelAnimationFrame(frame);
  }, [getAudio, isPlaying]);

  return [position, setPosition] as const;
}
