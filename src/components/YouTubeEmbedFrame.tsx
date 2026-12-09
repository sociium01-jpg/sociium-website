import { useRef, useState } from "react";
import { Loader2, Volume2, VolumeX, X } from "lucide-react";

interface YouTubeEmbedFrameProps {
  youtubeId: string;
  title: string;
  poster?: string;
  onClose?: () => void;
  closeLabel?: string;
  compact?: boolean;
}

/**
 * Shared YouTube iframe player with a non-overlapping docked control header,
 * poster/spinner placeholder while booting, and hardware-flat flex container
 * so playback never stalls behind 3D or backdrop-filter compositing layers.
 */
export function YouTubeEmbedFrame({
  youtubeId,
  title,
  poster,
  onClose,
  closeLabel = "Close video player",
  compact = false,
}: YouTubeEmbedFrameProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const isMutedRef = useRef(true);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const originParam =
    typeof window !== "undefined" && window.location?.origin
      ? `&origin=${encodeURIComponent(window.location.origin)}`
      : "";

  const sendCommand = (func: string, args: unknown[] = []) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: "command", func, args }),
      "https://www.youtube.com"
    );
  };

  const handleIframeLoad = () => {
    setIframeLoaded(true);
    sendCommand("playVideo");
    if (!isMutedRef.current) {
      sendCommand("unMute");
      sendCommand("setVolume", [100]);
    }
  };

  const toggleSound = () => {
    const nextMuted = !isMuted;
    isMutedRef.current = nextMuted;
    if (!nextMuted) {
      sendCommand("unMute");
      sendCommand("setVolume", [100]);
    } else {
      sendCommand("mute");
    }
    setIsMuted(nextMuted);
  };

  return (
    <div className="absolute inset-0 flex h-full w-full flex-col bg-[#030507]">
      {/* Docked top control bar sitting cleanly above the YouTube frame */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-[#070a0e] px-2.5 py-1.5 sm:px-3">
        <button
          type="button"
          onClick={toggleSound}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          className="app-tap inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3 text-xs font-medium text-white transition hover:border-[#67c7f2] hover:text-[#67c7f2]"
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

        {!compact && (
          <span className="hidden truncate text-[11px] font-medium text-[#9fb0c2] sm:inline">
            {title}
          </span>
        )}

        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="app-tap flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white transition hover:border-[#67c7f2]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#67c7f2]">
            HD Stream
          </span>
        )}
      </div>

      <div className="relative min-h-0 w-full flex-1 bg-black">
        {!iframeLoaded && (
          <div className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center gap-2 overflow-hidden bg-[#070a0e]">
            {poster && (
              <img
                src={poster}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full scale-105 object-cover opacity-35 blur-sm"
              />
            )}
            <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#030507]/80 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#67c7f2]" aria-hidden="true" />
              <span>Connecting stream...</span>
            </div>
          </div>
        )}

        <iframe
          ref={iframeRef}
          onLoad={handleIframeLoad}
          className="absolute inset-0 z-10 h-full w-full border-0"
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&rel=0&playsinline=1&enablejsapi=1${originParam}`}
          title={title}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </div>
  );
}
