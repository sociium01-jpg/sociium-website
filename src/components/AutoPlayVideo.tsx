import { useEffect, useRef } from "react";

interface AutoPlayVideoProps {
  src: string;
  className?: string;
  ariaLabel?: string;
  poster?: string;
  preload?: "auto" | "metadata" | "none";
  onVideoElement?: (el: HTMLVideoElement | null) => void;
  manualPaused?: boolean;
}

/**
 * Reliable muted looping MP4 player that enforces DOM muted/defaultMuted before
 * triggering playback and starts/resumes automatically via IntersectionObserver.
 */
export function AutoPlayVideo({
  src,
  className = "",
  ariaLabel,
  poster,
  preload = "auto",
  onVideoElement,
  manualPaused = false,
}: AutoPlayVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const vid = videoRef.current;
    onVideoElement?.(vid);
    if (!vid) return;

    vid.defaultMuted = true;
    vid.muted = true;
    vid.playsInline = true;

    const tryPlay = () => {
      if (manualPaused) return;
      if (vid.paused) {
        vid.play().catch(() => {});
      }
    };

    tryPlay();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            tryPlay();
          } else if (!vid.paused && !manualPaused) {
            vid.pause();
          }
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(vid);

    return () => {
      observer.disconnect();
    };
  }, [src, onVideoElement, manualPaused]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay={!manualPaused}
      muted
      loop
      playsInline
      preload={preload}
      aria-label={ariaLabel}
      className={className}
    />
  );
}
