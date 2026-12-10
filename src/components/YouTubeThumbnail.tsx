import { useState, type SyntheticEvent } from "react";

interface YouTubeThumbnailProps {
  youtubeId: string;
  initialSrc?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

/**
 * Renders highest-available YouTube cover image (maxresdefault.jpg when present),
 * automatically falling back cleanly to hqdefault.jpg on 404 or placeholder frames.
 */
export function YouTubeThumbnail({
  youtubeId,
  initialSrc,
  alt,
  width = 1280,
  height = 720,
  className = "",
}: YouTubeThumbnailProps) {
  const primary =
    initialSrc ?? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
  const hq = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
  const [fallbackForUrl, setFallbackForUrl] = useState<string | null>(null);

  const src = fallbackForUrl === primary ? hq : primary;

  const fallbackToHq = () => {
    if (src !== hq) {
      setFallbackForUrl(primary);
    }
  };

  const handleLoad = (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.naturalWidth === 120 && img.naturalHeight === 90) {
      fallbackToHq();
    }
  };

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="eager"
      onLoad={handleLoad}
      onError={fallbackToHq}
      className={className}
    />
  );
}
