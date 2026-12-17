"use client";

import { useEffect, useId, useRef, useState } from "react";
import { FileAudio, Trash2 } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  claimPlayback,
  getAudioFileProblem,
  MAX_AUDIO_FILE_BYTES,
  MAX_AUDIO_FILES,
} from "@/lib/audio";
import { formatFileSize } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Plays a file straight from the visitor's device, without uploading it. */
function LocalAudioPreview({ file }: { file: File }) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const url = URL.createObjectURL(file);
    audio.src = url;

    // Runs when the file is removed, the step changes or the page is left.
    return () => {
      audio.pause();
      audio.removeAttribute("src");
      URL.revokeObjectURL(url);
    };
  }, [file]);

  return (
    <audio
      ref={audioRef}
      controls
      preload="metadata"
      aria-label={`Preview of ${file.name}`}
      onPlay={(event) => claimPlayback(event.currentTarget)}
      className="mt-3 h-11 w-full"
    />
  );
}

const isSameFile = (a: File, b: File) =>
  a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;

type AudioFilePickerProps = { files: File[]; onChange: (files: File[]) => void };

export function AudioFilePicker({ files, onChange }: AudioFilePickerProps) {
  const id = useId();
  const [problems, setProblems] = useState<string[]>([]);

  function addFiles(selected: File[]) {
    const accepted = [...files];
    const found: string[] = [];

    for (const file of selected) {
      const problem = getAudioFileProblem(file);
      if (problem) found.push(problem);
      else if (accepted.some((other) => isSameFile(other, file)))
        found.push(`${file.name} is already in the list.`);
      else if (accepted.length >= MAX_AUDIO_FILES)
        found.push(`${file.name} was not added. You can select up to ${MAX_AUDIO_FILES} files.`);
      else accepted.push(file);
    }

    setProblems(found);
    onChange(accepted);
  }

  return (
    <div>
      <p className="text-base font-medium">
        Audio files <span className="font-normal text-muted-foreground">(optional)</span>
      </p>
      <p id={`${id}-hint`} className="mt-2 text-sm text-muted-foreground">
        MP3 or WAV, up to {formatFileSize(MAX_AUDIO_FILE_BYTES)} each and {MAX_AUDIO_FILES} files in
        total. Files stay on this device and are not uploaded.
      </p>
      <input
        id={id}
        type="file"
        multiple
        accept=".mp3,.wav,audio/mpeg,audio/wav"
        aria-describedby={`${id}-hint`}
        className="peer sr-only"
        onChange={(event) => {
          addFiles(Array.from(event.target.files ?? []));
          // Clearing the input lets the same file be chosen again after it is removed.
          event.target.value = "";
        }}
      />
      <label
        htmlFor={id}
        className={cn(
          buttonVariants({ variant: "outline" }),
          "mt-4 h-12 cursor-pointer px-5 text-base peer-focus-visible:border-ring peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50",
        )}
      >
        <FileAudio aria-hidden="true" />
        Choose audio files
      </label>

      <p role="status" className="mt-3 text-sm">
        {files.length > 0 &&
          `${files.length} ${files.length === 1 ? "file" : "files"} ready on this device.`}
      </p>
      {problems.length > 0 && (
        <ul role="alert" className="mt-2 grid gap-1 text-sm font-medium text-destructive">
          {problems.map((problem) => (
            <li key={problem}>{problem}</li>
          ))}
        </ul>
      )}

      <ul className="mt-4 grid gap-3">
        {files.map((file) => (
          <li key={`${file.name}-${file.size}-${file.lastModified}`} className="rounded-xl border p-4">
            <div className="flex items-center justify-between gap-4">
              <p className="min-w-0">
                <span className="block truncate font-medium">{file.name}</span>
                <span className="text-sm text-muted-foreground">{formatFileSize(file.size)}</span>
              </p>
              <Button
                type="button"
                variant="ghost"
                aria-label={`Remove ${file.name}`}
                onClick={() => {
                  setProblems([]);
                  onChange(files.filter((other) => other !== file));
                }}
                className="size-11"
              >
                <Trash2 aria-hidden="true" />
              </Button>
            </div>
            <LocalAudioPreview file={file} />
          </li>
        ))}
      </ul>
    </div>
  );
}
