import { useId } from "react";
import type {
  PodcastPlatformId,
  PodcastPlatformLink,
} from "../data/sociiumData";

export function PlatformLogo({
  id,
  className = "h-5 w-5",
}: {
  id: PodcastPlatformId;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");

  if (id === "spotify") {
    return (
      <svg
        className={`${className} shrink-0`}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="11" fill="#1DB954" />
        <path
          d="M6.8 9.45c3.4-.95 7.45-.75 10.6 1.05"
          stroke="#030507"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M7.65 12.65c2.85-.8 6.1-.6 8.65.9"
          stroke="#030507"
          strokeWidth="1.85"
          strokeLinecap="round"
        />
        <path
          d="M8.5 15.6c2.25-.55 4.8-.4 6.85.75"
          stroke="#030507"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === "apple") {
    const gradId = `apple-pod-${uid}`;
    return (
      <svg
        className={`${className} shrink-0`}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F452FF" />
            <stop offset="100%" stopColor="#832BC1" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="22" height="22" rx="5.5" fill={`url(#${gradId})`} />
        <path
          d="M6.1 14.5a6.6 6.6 0 1 1 11.8 0"
          stroke="#FFFFFF"
          strokeWidth="1.45"
          strokeLinecap="round"
        />
        <path
          d="M8.5 13.4a3.9 3.9 0 1 1 7 0"
          stroke="#FFFFFF"
          strokeWidth="1.45"
          strokeLinecap="round"
        />
        <circle cx="12" cy="10.8" r="1.55" fill="#FFFFFF" />
        <path
          d="M10.45 14.4c0-.85.7-1.55 1.55-1.55s1.55.7 1.55 1.55l-.55 4.2a1 1 0 0 1-2 0l-.55-4.2Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (id === "amazon") {
    const gradId = `amazon-music-${uid}`;
    return (
      <svg
        className={`${className} shrink-0`}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#25D1DA" />
            <stop offset="100%" stopColor="#0077C8" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="22" height="22" rx="5.5" fill={`url(#${gradId})`} />
        <path
          d="M7 10.6c0-2.6 2.2-4.6 5-4.6s5 2 5 4.6"
          stroke="#FFFFFF"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M9.4 11.4V9.8a2.6 2.6 0 1 1 5.2 0v1.6"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M6.4 15.2c3.2 2.4 7.7 2.5 11.1.35"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M15.8 14.35l2.05.35-.45 2"
          stroke="#FFFFFF"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      className={`${className} shrink-0`}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect x="1" y="4" width="22" height="16" rx="4.5" fill="#FF0000" />
      <path d="M10 9l5.5 3L10 15V9Z" fill="#FFFFFF" />
    </svg>
  );
}

interface PodcastPlatformBadgesProps {
  platforms: PodcastPlatformLink[];
  showName: string;
  variant?: "pills" | "icons";
  className?: string;
}

const HOVER_BORDER: Record<PodcastPlatformId, string> = {
  spotify: "hover:border-[#1DB954]/65 hover:bg-[#1DB954]/10",
  apple: "hover:border-[#D946EF]/65 hover:bg-[#D946EF]/10",
  amazon: "hover:border-[#25D1DA]/65 hover:bg-[#25D1DA]/10",
  youtube: "hover:border-[#FF0000]/65 hover:bg-[#FF0000]/10",
};

export function PodcastPlatformBadges({
  platforms,
  showName,
  variant = "pills",
  className = "",
}: PodcastPlatformBadgesProps) {
  if (platforms.length === 0) return null;

  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${className}`}
      aria-label={`${showName} listening platforms`}
    >
      {platforms.map((platform) => (
        <a
          key={platform.id}
          href={platform.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Listen to ${showName} on ${platform.label}`}
          title={`Listen to ${showName} on ${platform.label}`}
          className={`app-tap inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-xs font-medium text-white transition duration-200 hover:-translate-y-0.5 ${HOVER_BORDER[platform.id]} ${
            variant === "icons"
              ? "h-11 w-11 shrink-0"
              : "min-h-[44px] gap-2 px-3.5 py-1.5"
          }`}
        >
          <PlatformLogo
            id={platform.id}
            className={variant === "icons" ? "h-5 w-5" : "h-4 w-4"}
          />
          {variant === "pills" && <span>{platform.label}</span>}
        </a>
      ))}
    </div>
  );
}
