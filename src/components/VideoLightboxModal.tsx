import { useEffect, useRef } from "react";
import { X, ExternalLink } from "lucide-react";

export type LightboxMedia =
  | {
      kind: "youtube";
      youtubeId: string;
      title: string;
      subtitle?: string;
      orientation?: "landscape" | "portrait";
      externalUrl?: string;
    }
  | {
      kind: "mp4";
      src: string;
      title: string;
      subtitle?: string;
    };

interface VideoLightboxModalProps {
  media: LightboxMedia | null;
  onClose: () => void;
}

export function VideoLightboxModal({ media, onClose }: VideoLightboxModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!media) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      prevFocus?.focus();
    };
  }, [media, onClose]);

  if (!media) return null;

  const isPortrait = media.kind === "youtube" && media.orientation === "portrait";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={media.title}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#030507]/90 p-4 backdrop-blur-md sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#0b0f14] shadow-2xl ${
          isPortrait ? "max-w-[400px]" : "max-w-5xl"
        }`}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/15 px-5 py-3.5">
          <div className="min-w-0">
            <h3 className="truncate font-display text-base font-semibold text-white sm:text-lg">
              {media.title}
            </h3>
            {media.subtitle && (
              <p className="truncate text-xs text-[#b0bac5] sm:text-sm">
                {media.subtitle}
              </p>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {media.kind === "youtube" && media.externalUrl && (
              <a
                href={media.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 px-3 text-xs font-medium text-white transition hover:border-[#67c7f2] hover:text-[#67c7f2]"
              >
                YouTube
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close video player"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className={`relative w-full bg-black ${
            isPortrait ? "aspect-[9/16] max-h-[78vh]" : "aspect-video"
          }`}
        >
          {media.kind === "youtube" ? (
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${media.youtubeId}?autoplay=1&rel=0&playsinline=1`}
              title={media.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <video
              className="h-full w-full object-contain"
              src={media.src}
              controls
              autoPlay
              playsInline
            />
          )}
        </div>
      </div>
    </div>
  );
}
