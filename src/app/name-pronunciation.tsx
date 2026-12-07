"use client";

import { useId, useRef, useState } from "react";

export function NamePronunciation() {
  const audio = useRef<HTMLAudioElement>(null);
  const tooltipId = useId();
  const [hint, setHint] = useState<"hidden" | "ready" | "error">("hidden");

  async function playPronunciation() {
    const clip = audio.current;
    if (!clip) return;
    try {
      clip.currentTime = 0;
      await clip.play();
      setHint("hidden");
    } catch {
      setHint("error");
    }
  }

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setHint("ready")}
      onMouseLeave={() => setHint("hidden")}
    >
      <button
        type="button"
        aria-label="Play pronunciation of Kaustubh (cause-tu̇b)"
        aria-describedby={hint !== "hidden" ? tooltipId : undefined}
        className="cursor-pointer text-text no-underline hover:text-accent-hover"
        onFocus={() => setHint("ready")}
        onBlur={() => setHint("hidden")}
        onKeyDown={(event) => {
          if (event.key === "Escape") setHint("hidden");
        }}
        onClick={playPronunciation}
      >
        (cause-tu̇b)
      </button>
      {hint !== "hidden" && (
        <span id={tooltipId} role="tooltip" className="absolute bottom-full left-1/2 z-10 -translate-x-1/2 pb-1">
          <span className="flex items-center gap-1.5 whitespace-nowrap rounded bg-text px-2 py-1 text-xs text-bg">
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5 6 9H3v6h3l5 4zM15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12" />
            </svg>
            {hint === "error" ? "Playback failed. Try again." : "Hear pronunciation"}
          </span>
        </span>
      )}
      <audio ref={audio} src="/audio/kaustubh.mp3" preload="none" />
    </span>
  );
}
