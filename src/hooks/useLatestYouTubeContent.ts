import { useEffect, useState } from "react";
import {
  DOCTOR_SHORTS,
  PODCAST_EPISODES,
  type DoctorShort,
  type PodcastEpisode,
} from "../data/sociiumData";
import type { SyncedYouTubePayload } from "../utils/youtubeFeedParser";

/**
 * Provides curated fallback episodes & shorts immediately on initial paint, then
 * refreshes live from /api/youtube-latest so newly published episodes from
 * @ClinicalCoffee and @TheBusinessCouchShow appear automatically.
 */
export function useLatestYouTubeContent() {
  const [episodes, setEpisodes] = useState<PodcastEpisode[]>(PODCAST_EPISODES);
  const [shorts, setShorts] = useState<DoctorShort[]>(DOCTOR_SHORTS);
  const [isLiveSynced, setIsLiveSynced] = useState(false);

  useEffect(() => {
    let active = true;

    fetch("/api/youtube-latest")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: SyncedYouTubePayload | null) => {
        if (!active || !data) return;
        if (Array.isArray(data.episodes) && data.episodes.length > 0) {
          setEpisodes(data.episodes);
        }
        if (Array.isArray(data.shorts) && data.shorts.length > 0) {
          setShorts(data.shorts);
        }
        if ((data.liveCount ?? 0) > 0) {
          setIsLiveSynced(true);
        }
      })
      .catch(() => {
        // Silently retain curated fallback list when offline
      });

    return () => {
      active = false;
    };
  }, []);

  return { episodes, shorts, isLiveSynced };
}
