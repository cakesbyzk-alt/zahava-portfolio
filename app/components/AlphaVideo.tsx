"use client";

import { useEffect, useState, type CSSProperties } from "react";

/**
 * Plays a looping animation with a transparent background.
 * Safari gets HEVC-with-alpha (.mp4), every other browser gets VP9 (.webm).
 */
export default function AlphaVideo({
  base,
  label,
  className,
  style,
}: {
  /** Path without extension, e.g. "/home-hero/desktop" */
  base: string;
  label?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  if (!ready) {
    return <div className={className} style={style} />;
  }

  const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  return (
    <video
      src={isSafari ? `${base}.mp4` : `${base}.webm`}
      autoPlay={!prefersReduced}
      loop
      muted
      playsInline
      preload="auto"
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className}
      style={style}
    />
  );
}
