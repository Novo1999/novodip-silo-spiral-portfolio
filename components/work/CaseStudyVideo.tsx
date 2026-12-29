"use client";

import { useEffect, useRef } from "react";

type Props = { src: string; poster: string; label: string };

/**
 * Silent project film. Starts by itself the first time it scrolls into view,
 * unless the visitor prefers reduced motion; the controls are always there.
 */
export default function CaseStudyVideo({ src, poster, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // Autoplay can be refused (e.g. data saver); the poster and controls remain
        video.play().catch(() => {});
      },
      { threshold: 0.4 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      width={1920}
      height={1080}
      muted
      controls
      playsInline
      preload="metadata"
      className="block h-auto w-full"
    />
  );
}
