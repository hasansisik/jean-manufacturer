"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";

type Props = { src: string; poster: string; pauseLabel: string; playLabel: string };

/** Muted, looping background video with an accessible pause toggle. */
export default function VideoBackground({ src, poster, pauseLabel, playLabel }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    // Respect users who prefer reduced motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ref.current?.pause();
    }
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play();
    else v.pause();
  };

  return (
    <>
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-hidden
      />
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
