import { useRef, useState } from "react";
import { Volume2, VolumeX, X } from "lucide-react";

interface YouTubeEmbedFrameProps {
  youtubeId: string;
  title: string;
  onClose?: () => void;
  closeLabel?: string;
  compact?: boolean;
}

/**
 * Shared YouTube iframe player using autoplay=1&mute=1 + enablejsapi=1
 * so single-click triggers start playback immediately in desktop/mobile browsers,
 * with a frosted-glass Sound On / Mute toggle via YouTube's postMessage API.
 */
export function YouTubeEmbedFrame({
  youtubeId,
  title,
  onClose,
  closeLabel = "Close video player",
  compact = false,
}: YouTubeEmbedFrameProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleSound = () => {
    const win = iframeRef.current?.contentWindow;
    if (win) {
      const cmd = isMuted ? "unMute" : "mute";
      win.postMessage(
        JSON.stringify({ event: "command", func: cmd, args: [] }),
        "https://www.youtube.com"
      );
      if (isMuted) {
        win.postMessage(
          JSON.stringify({ event: "command", func: "setVolume", args: [100] }),
          "https://www.youtube.com"
        );
      }
    }
    setIsMuted((prev) => !prev);
  };

  return (
    <div className="absolute inset-0 h-full w-full bg-black">
      <iframe
        ref={iframeRef}
        className="h-full w-full border-0"
        src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&rel=0&playsinline=1&enablejsapi=1`}
        title={title}
        referrerPolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />

      {/* Frosted glass player overlay controls */}
      <div
        className={`pointer-events-none absolute left-2.5 right-2.5 top-2.5 z-10 flex items-center justify-between gap-2 ${
          compact ? "" : "sm:left-3 sm:right-3 sm:top-3"
        }`}
      >
        <button
          type="button"
          onClick={toggleSound}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          className="app-tap pointer-events-auto inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/25 bg-[#030507]/80 px-3 text-xs font-medium text-white backdrop-blur-md transition hover:border-[#67c7f2]"
        >
          {isMuted ? (
            <>
              <VolumeX className="h-3.5 w-3.5 text-[#67c7f2]" aria-hidden="true" />
              <span>{compact ? "Sound" : "Tap for Sound"}</span>
            </>
          ) : (
            <>
              <Volume2 className="h-3.5 w-3.5 text-[#67c7f2]" aria-hidden="true" />
              <span>Sound On</span>
            </>
          )}
        </button>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="app-tap pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#030507]/85 text-white backdrop-blur-md transition hover:border-[#67c7f2]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
