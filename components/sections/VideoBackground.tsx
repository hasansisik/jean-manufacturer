"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Icon from "@/components/ui/Icon";

const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

type Props = { sources: string[]; poster: string; pauseLabel: string; playLabel: string };

/**
 * Muted background videos played one after another (then from the start
 * again), cross-fading between clips. Only the playing clip and the next one
 * are loaded. Has an accessible pause toggle and respects reduced motion.
 */
export default function VideoBackground({ sources, poster, pauseLabel, playLabel }: Props) {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  // Mirrors the active clip's play/pause events
  const [playing, setPlaying] = useState(true);
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED).matches, () => false);
  const next = (active + 1) % sources.length;

  // Start the active clip from the beginning; keep the others paused
  useEffect(() => {
    refs.current.forEach((video, i) => {
      if (!video) return;
      if (i === active) {
        video.currentTime = 0;
        if (reduced) video.pause();
        else video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [active, reduced]);

  const toggle = () => {
    const video = refs.current[active];
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      {sources.map((src, i) => (
        <video
          key={src}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}
          src={src}
          poster={i === 0 ? poster : undefined}
          muted
          playsInline
          // A single clip loops on its own; several clips hand over on `ended`
          loop={sources.length === 1}
          autoPlay={i === 0 && !reduced}
          preload={i === active ? "auto" : i === next ? "auto" : "none"}
          onEnded={() => setActive(next)}
          onPlay={() => i === active && setPlaying(true)}
          onPause={() => i === active && !refs.current[i]?.ended && setPlaying(false)}
          aria-hidden
        />
      ))}
      <button
        type="button"
        onClick={toggle}
        className="absolute right-5 top-24 z-20 flex h-10 w-10 items-center justify-center border border-white/30 text-white transition-colors hover:border-white md:right-8 md:top-28"
        aria-label={playing ? pauseLabel : playLabel}
      >
        <Icon name={playing ? "pause" : "play"} className="h-4 w-4" />
      </button>
    </>
  );
}
