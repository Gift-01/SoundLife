let activeAudio: HTMLAudioElement | null = null;

/** Call when an audio element starts playing, so only one plays at a time. */
export function claimPlayback(audio: HTMLAudioElement) {
  if (activeAudio && activeAudio !== audio) activeAudio.pause();
  activeAudio = audio;
}

export const MAX_AUDIO_FILES = 10;
export const MAX_AUDIO_FILE_BYTES = 50 * 1024 * 1024;

const AUDIO_TYPES: Record<string, string[]> = {
  mp3: ["audio/mpeg", "audio/mp3"],
  wav: ["audio/wav", "audio/x-wav", "audio/wave", "audio/vnd.wave"],
};

/** Returns a message explaining why a file was rejected, or null if it is fine. */
export function getAudioFileProblem(file: File) {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  const allowedTypes = AUDIO_TYPES[extension];

  // Some systems report no type at all, so an empty type is allowed.
  if (!allowedTypes || (file.type && !allowedTypes.includes(file.type))) {
    return `${file.name} is not an MP3 or WAV file.`;
  }
  if (file.size === 0) return `${file.name} is empty.`;
  if (file.size > MAX_AUDIO_FILE_BYTES) return `${file.name} is larger than 50 MB.`;
  return null;
}
