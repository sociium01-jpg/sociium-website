import type { DoctorShort, PodcastEpisode } from "../data/sociiumData.ts";
import { DOCTOR_SHORTS, PODCAST_EPISODES } from "../data/sociiumData.ts";

export const CLINICAL_COFFEE_CHANNEL_ID = "UCw2BqSsGn-igThuc5jd5K_g";
export const BUSINESS_COUCH_CHANNEL_ID = "UCVnUgSXUlWnFS7NwslztSgw";

export const EXCLUDED_VIDEO_IDS = new Set<string>([
  "QFoswDlawyI", // Removed Smitha Krishnamurty / Bodha Homes per user request
  "9Yhn2KPqLRE", // Channel intro trailer
  "1VInldVwj5Y", // Old live stream placeholder
]);

const EPISODE_OVERRIDES: Record<
  string,
  Partial<Pick<PodcastEpisode, "guest" | "role" | "title">>
> = {
  PoU7nPcw7U4: {
    guest: "Edwisely Founders",
    role: "Higher Education & EdTech",
    title: "Why Two Founders Are Rethinking the Future of Higher Education",
  },
  FdPVTU5G4Ls: {
    guest: "Dr. Rakesh Gandla",
    role: "Founder · Kalories Chocolate",
    title: "How Kalories Is Reinventing Chocolate in India",
  },
  lJyTSzfHTvc: {
    guest: "Dr. VSV Prasad",
    role: "Founder, Lotus Hospitals · Hyderabad",
    title: "The Call No Parent Should Miss: Pediatric Critical Care",
  },
  "d0C-V18Nm4Y": {
    guest: "Dr. Nisarga",
    role: "Cardiology & Interventional Insights",
    title: "Stent or Bypass? How Doctors Actually Decide",
  },
  Irr6ACVqPYg: {
    guest: "Dr. Venkat Ramesh",
    role: "Infectious Diseases Specialist",
    title: "HIV and STIs: What Everyone Should Know",
  },
  "52sMmbultD4": {
    guest: "Dr. Kinnera Reddy",
    role: "Aesthetic Medicine Specialist",
    title: "Understanding Aesthetic Medicine Beyond Social Myths",
  },
  "Oq-blnWPVUc": {
    guest: "V Rajesh",
    role: "Founder, BizRights",
    title: "Inside the World of Trademarks and Brand Protection",
  },
  "0PFk201IpBM": {
    guest: "Dr. Akhila Reddy",
    role: "AMC Hospital · Healthcare Leadership",
    title: "Why Every Family Needs a Doctor They Can Trust",
  },
  ZZS3bKjHK7I: {
    guest: "Dr. Ashutosh Kumar",
    role: "Senior Cardiologist",
    title: "Palpitations, Heart Blocks and Sudden Cardiac Arrest Explained",
  },
  PAKSYRSx_pI: {
    guest: "Devender Reddy",
    role: "EV & Mobility Leadership · E-Ride",
    title: "Charging the Future: Inside India's EV Leadership Shift",
  },
  jvg1v6jsEL0: {
    guest: "Dr. SRK Dikshit",
    role: "Orthopedic & Joint Replacement Specialist",
    title: "Knee Pain: When Do You Actually Need Joint Replacement Surgery?",
  },
  "8H7JMX1g6X8": {
    guest: "E Egg Shop Founders",
    role: "Food Quality & D2C Brand",
    title: "The Truth About Premium Eggs & Brand Trust",
  },
};

function decodeXmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

export function formatMetricLabel(views: number, suffix = "Views"): string {
  if (views >= 100_000) {
    const lakhs = (views / 100_000).toFixed(2).replace(/\.00$/, "");
    return `${lakhs} Lakh+ ${suffix}`;
  }
  if (views >= 1_000) {
    const k = Math.floor(views / 100) / 10;
    return `${Number.isInteger(k) ? k.toFixed(0) : k.toFixed(1)}K+ ${suffix}`;
  }
  if (views > 0) {
    return `${views} ${suffix}`;
  }
  return suffix === "Views" ? "Latest Release" : "Latest Short";
}

function splitYouTubeTitle(
  rawTitle: string,
  show: "Clinical Coffee" | "Business Couch Show"
): { guest: string; role: string; title: string } {
  const parts = rawTitle
    .split("|")
    .map((p) => p.replace(/#\S+/g, "").trim())
    .filter(
      (p) =>
        p.length > 0 &&
        !/^(clinical coffee|the business couch show|business couch show|hyderabad)$/i.test(
          p
        )
    );

  if (parts.length === 0) {
    return {
      guest: show,
      role: `${show} Edition`,
      title: rawTitle,
    };
  }

  if (parts.length === 1) {
    return {
      guest: parts[0],
      role: show === "Clinical Coffee" ? "Clinical Coffee Specialist" : "Business Couch Guest",
      title: parts[0],
    };
  }

  const candidateGuest = parts[1];
  const looksLikeGuest =
    /^(dr\.?|mr\.?|ms\.?|prof\.?)/i.test(candidateGuest) ||
    candidateGuest.split(/\s+/).length <= 4;

  return {
    title: parts[0],
    guest: looksLikeGuest ? candidateGuest : show,
    role: parts[2] ?? (show === "Clinical Coffee" ? "Medical Expert" : "Founder & Leader"),
  };
}

interface ParsedEntry {
  youtubeId: string;
  rawTitle: string;
  publishedAt: string;
  url: string;
  views: number;
  isShort: boolean;
}

export function parseYouTubeAtomEntries(xml: string): ParsedEntry[] {
  const entries: ParsedEntry[] = [];
  const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
  let match: RegExpExecArray | null;

  while ((match = entryRegex.exec(xml)) !== null) {
    const block = match[1];
    const idMatch = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
    const titleMatch = block.match(/<title>([^<]*)<\/title>/);
    const pubMatch = block.match(/<published>([^<]+)<\/published>/);
    const linkMatch = block.match(/<link[^>]*href="([^"]+)"/);
    const viewsMatch = block.match(/<media:statistics[^>]*views="(\d+)"/);

    if (!idMatch || !linkMatch) continue;
    const youtubeId = idMatch[1].trim();
    if (EXCLUDED_VIDEO_IDS.has(youtubeId)) continue;

    const url = linkMatch[1].trim();
    entries.push({
      youtubeId,
      rawTitle: decodeXmlEntities(titleMatch?.[1] ?? ""),
      publishedAt: pubMatch?.[1] ?? "",
      url,
      views: Number(viewsMatch?.[1] ?? 0),
      isShort: url.includes("/shorts/"),
    });
  }

  return entries;
}

export interface SyncedYouTubePayload {
  episodes: PodcastEpisode[];
  shorts: DoctorShort[];
  syncedAt: string;
  liveCount: number;
}

const THUMBNAIL_OVERRIDES: Record<string, string> = {
  "Oq-blnWPVUc": "https://i.ytimg.com/vi/Oq-blnWPVUc/sddefault.jpg",
  PAKSYRSx_pI: "https://i.ytimg.com/vi/PAKSYRSx_pI/sddefault.jpg",
};

async function resolveEpisodeThumbnail(youtubeId: string): Promise<string> {
  if (THUMBNAIL_OVERRIDES[youtubeId]) {
    return THUMBNAIL_OVERRIDES[youtubeId];
  }
  const maxresUrl = `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;
  try {
    const head = await fetch(maxresUrl, {
      method: "HEAD",
      signal: AbortSignal.timeout(2500),
    });
    if (head.ok) return maxresUrl;
    const sdUrl = `https://i.ytimg.com/vi/${youtubeId}/sddefault.jpg`;
    const sdHead = await fetch(sdUrl, {
      method: "HEAD",
      signal: AbortSignal.timeout(2500),
    });
    if (sdHead.ok) return sdUrl;
  } catch {
    // Fall through to guaranteed hqdefault on timeout
  }
  return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
}

export async function buildMergedYouTubePayload(): Promise<SyncedYouTubePayload> {
  const feeds: Array<{
    channelId: string;
    show: "Clinical Coffee" | "Business Couch Show";
  }> = [
    { channelId: CLINICAL_COFFEE_CHANNEL_ID, show: "Clinical Coffee" },
    { channelId: BUSINESS_COUCH_CHANNEL_ID, show: "Business Couch Show" },
  ];

  const liveEpisodes: Array<PodcastEpisode & { publishedAt: string }> = [];
  const liveShorts: Array<DoctorShort & { publishedAt: string }> = [];
  const liveMetricMap = new Map<string, number>();

  await Promise.all(
    feeds.map(async ({ channelId, show }) => {
      try {
        const res = await fetch(
          `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`,
          {
            headers: {
              "User-Agent": "SOCIIUM-Site-Feed/1.0",
              Accept: "application/atom+xml,application/xml,text/xml",
            },
            signal: AbortSignal.timeout(7000),
          }
        );
        if (!res.ok) return;
        const xml = await res.text();
        const entries = parseYouTubeAtomEntries(xml);
        const episodeThumbPairs = await Promise.all(
          entries
            .filter((item) => !item.isShort)
            .map(async (item) => [item.youtubeId, await resolveEpisodeThumbnail(item.youtubeId)] as const)
        );
        const episodeThumbs = new Map<string, string>(episodeThumbPairs);

        for (const item of entries) {
          liveMetricMap.set(item.youtubeId, item.views);
          if (item.isShort) {
            const parsed = splitYouTubeTitle(item.rawTitle, show);
            liveShorts.push({
              id: `yt-short-${item.youtubeId}`,
              youtubeId: item.youtubeId,
              show,
              speaker: parsed.guest,
              topic: parsed.title,
              viewsLabel:
                item.views > 0
                  ? `${formatMetricLabel(item.views, "Views")} · YouTube Shorts`
                  : "Latest · YouTube Shorts",
              thumbnail: `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`,
              youtubeUrl: item.url,
              publishedAt: item.publishedAt,
            });
          } else {
            const ov = EPISODE_OVERRIDES[item.youtubeId];
            const parsed = splitYouTubeTitle(item.rawTitle, show);
            liveEpisodes.push({
              id: `yt-ep-${item.youtubeId}`,
              youtubeId: item.youtubeId,
              show,
              guest: ov?.guest ?? parsed.guest,
              role: ov?.role ?? parsed.role,
              title: ov?.title ?? parsed.title,
              metric: formatMetricLabel(item.views, "Views"),
              thumbnail:
                episodeThumbs.get(item.youtubeId) ??
                `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`,
              youtubeUrl: `https://www.youtube.com/watch?v=${item.youtubeId}`,
              publishedAt: item.publishedAt,
            });
          }
        }
      } catch {
        // Fallback gracefully to static dataset for offline/timeout resilience
      }
    })
  );

  // Interleave latest uploads across Clinical Coffee & Business Couch Show newest-first
  liveEpisodes.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  const mergedEpisodes: PodcastEpisode[] = [];
  const seenIds = new Set<string>();

  for (const ep of liveEpisodes) {
    if (seenIds.has(ep.youtubeId) || EXCLUDED_VIDEO_IDS.has(ep.youtubeId)) continue;
    seenIds.add(ep.youtubeId);
    const { publishedAt: _drop, ...cleanEp } = ep;
    void _drop;
    mergedEpisodes.push(cleanEp);
  }

  for (const fallback of PODCAST_EPISODES) {
    if (seenIds.has(fallback.youtubeId) || EXCLUDED_VIDEO_IDS.has(fallback.youtubeId)) {
      continue;
    }
    seenIds.add(fallback.youtubeId);
    const liveViews = liveMetricMap.get(fallback.youtubeId);
    mergedEpisodes.push({
      ...fallback,
      metric:
        liveViews && liveViews > 0
          ? formatMetricLabel(liveViews, "Views")
          : fallback.metric,
    });
  }

  // Shorts: blend top viral clinical shorts with newest Shorts from both shows
  const mergedShorts: DoctorShort[] = [];
  const seenShortIds = new Set<string>();

  for (const fallbackShort of DOCTOR_SHORTS) {
    if (seenShortIds.has(fallbackShort.youtubeId)) continue;
    seenShortIds.add(fallbackShort.youtubeId);
    const liveViews = liveMetricMap.get(fallbackShort.youtubeId);
    mergedShorts.push({
      ...fallbackShort,
      viewsLabel:
        liveViews && liveViews > 0
          ? `${formatMetricLabel(liveViews, "Views")} · YouTube Shorts`
          : fallbackShort.viewsLabel,
    });
  }

  liveShorts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  for (const freshShort of liveShorts.slice(0, 6)) {
    if (seenShortIds.has(freshShort.youtubeId)) continue;
    seenShortIds.add(freshShort.youtubeId);
    const { publishedAt: _drop, ...cleanShort } = freshShort;
    void _drop;
    mergedShorts.push(cleanShort);
  }

  return {
    episodes: mergedEpisodes,
    shorts: mergedShorts,
    syncedAt: new Date().toISOString(),
    liveCount: liveEpisodes.length + liveShorts.length,
  };
}
