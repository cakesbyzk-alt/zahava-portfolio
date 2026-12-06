"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/**
 * Looping hero/about animation.
 * Prefers VP9 WebM with alpha; falls back to H.264 (lilac background baked in)
 * so Safari and other browsers still get reliable autoplay motion.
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
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      video.pause();
      return;
    }

    const tryPlay = () => {
      void video.play().catch(() => {});
    };

    tryPlay();
    video.addEventListener("loadeddata", tryPlay);
    video.addEventListener("canplay", tryPlay);
    return () => {
      video.removeEventListener("loadeddata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
    };
  }, [base]);

  return (
    <video
      ref={videoRef}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className}
      style={style}>
      <source src={`${base}.webm`} type="video/webm" />
      <source src={`${base}.mp4`} type="video/mp4" />
    </video>
  );
}
