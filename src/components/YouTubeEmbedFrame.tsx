import { useEffect, useRef, useState } from "react";
import { Loader2, Volume2, VolumeX, X } from "lucide-react";

interface YouTubeEmbedFrameProps {
  youtubeId: string;
  title: string;
  poster?: string;
  fallbackPoster?: string;
  onClose?: () => void;
  closeLabel?: string;
  compact?: boolean;
}

/**
 * Shared YouTube iframe player with a non-overlapping docked control header,
 * crisp poster placeholder while 4K stream boots, and hardware-flat flex container
 * so playback never stalls behind 3D or backdrop-filter compositing layers.
 */
export function YouTubeEmbedFrame({
  youtubeId,
  title,
  poster,
  fallbackPoster,
  onClose,
  closeLabel = "Close video player",
  compact = false,
}: YouTubeEmbedFrameProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const paintTimerRef = useRef<number | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const isMutedRef = useRef(true);
  const [playerPainted, setPlayerPainted] = useState(false);

  useEffect(() => {
    return () => {
      if (paintTimerRef.current !== null) {
        window.clearTimeout(paintTimerRef.current);
      }
    };
  }, []);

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
    sendCommand("setPlaybackQuality", ["hd2160"]);
    sendCommand("setPlaybackQualityRange", ["hd2160", "hd2160"]);
    sendCommand("playVideo");
    if (!isMutedRef.current) {
      sendCommand("unMute");
      sendCommand("setVolume", [100]);
    }
    if (paintTimerRef.current !== null) {
      window.clearTimeout(paintTimerRef.current);
    }
    paintTimerRef.current = window.setTimeout(() => {
      setPlayerPainted(true);
    }, 650);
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

        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-full border border-[#67c7f2]/35 bg-[#149bdd]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#67c7f2]">
            4K Ultra HD
          </span>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="app-tap flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white transition hover:border-[#67c7f2]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="relative min-h-0 w-full flex-1 bg-black">
        {!playerPainted && (
          <div className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center gap-2 overflow-hidden bg-[#070a0e]">
            {fallbackPoster && (
              <img
                src={fallbackPoster}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover opacity-75"
              />
            )}
            {poster && (
              <img
                src={poster}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover opacity-85"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#030507]/85 via-transparent to-[#030507]/40"
            />
            <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#030507]/85 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#67c7f2]" aria-hidden="true" />
              <span>Starting 4K stream...</span>
            </div>
          </div>
        )}

        <iframe
          ref={iframeRef}
          onLoad={handleIframeLoad}
          className={`absolute inset-0 z-10 h-full w-full border-0 transition-opacity duration-500 ${
            playerPainted ? "opacity-100" : "opacity-0"
          }`}
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&rel=0&playsinline=1&enablejsapi=1&vq=hd2160${originParam}`}
          title={title}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </div>
  );
}
