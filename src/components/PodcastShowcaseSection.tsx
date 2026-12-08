import { useEffect, useRef, useState } from "react";
import Swiper from "swiper";
import { Navigation } from "swiper/modules";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Play,
  CheckCircle2,
} from "lucide-react";
import {
  PODCAST_EPISODES,
  PODCAST_SHOWS,
  type ServiceInterest,
} from "../data/sociiumData";
import type { LightboxMedia } from "./VideoLightboxModal";

interface PodcastShowcaseSectionProps {
  onPlayMedia: (media: LightboxMedia) => void;
  onBookClick: (interest: ServiceInterest) => void;
}

export function PodcastShowcaseSection({
  onPlayMedia,
  onBookClick,
}: PodcastShowcaseSectionProps) {
  const [activeShowId, setActiveShowId] = useState<"clinical-coffee" | "business-couch">(
    "clinical-coffee"
  );
  const [episodeFilter, setEpisodeFilter] = useState<
    "All" | "Clinical Coffee" | "Business Couch Show"
  >("All");
  const [inlineVideoId, setInlineVideoId] = useState<string | null>(null);

  const swiperContainerRef = useRef<HTMLDivElement>(null);
  const swiperInstanceRef = useRef<Swiper | null>(null);
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);

  const activeShow =
    PODCAST_SHOWS.find((s) => s.id === activeShowId) ?? PODCAST_SHOWS[0];

  const filteredEpisodes =
    episodeFilter === "All"
      ? PODCAST_EPISODES
      : PODCAST_EPISODES.filter((ep) => ep.show === episodeFilter);

  useEffect(() => {
    if (!swiperContainerRef.current) return;
    swiperInstanceRef.current?.destroy(true, true);
    swiperInstanceRef.current = new Swiper(swiperContainerRef.current, {
      modules: [Navigation],
      slidesPerView: 1.08,
      spaceBetween: 16,
      navigation: {
        prevEl: prevBtnRef.current,
        nextEl: nextBtnRef.current,
      },
      breakpoints: {
        640: { slidesPerView: 1.3, spaceBetween: 20 },
        1024: { slidesPerView: 1.65, spaceBetween: 24 },
      },
    });
    return () => {
      swiperInstanceRef.current?.destroy(true, true);
    };
  }, [episodeFilter]);

  return (
    <>
      {/* 1. Flagship Podcast Switcher (Poddster .studio-section tabbed showcase adapted for Clinical Coffee & Business Couch Show) */}
      <section
        id="podcasts"
        className="border-t border-white/10 bg-[#030507] py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#67c7f2]">
              Flagship SOCIIUM Podcasts
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Clinical Coffee &amp; The Business Couch Show
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#b0bac5] sm:text-lg">
              Two signature video podcast platforms recorded in our studio. Built to
              turn doctor knowledge and founder journeys into lasting authority.
            </p>
          </div>

          {/* Poddster .studio__head pill selector */}
          <div
            role="tablist"
            aria-label="Select flagship podcast show"
            className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5"
          >
            <div className="flex flex-wrap gap-2.5">
              {PODCAST_SHOWS.map((show) => {
                const isActive = show.id === activeShowId;
                return (
                  <button
                    key={show.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveShowId(show.id);
                      setInlineVideoId(null);
                    }}
                    className={`studio-tab-btn ${isActive ? "is-active" : ""}`}
                  >
                    {show.name}
                  </button>
                );
              })}
            </div>

            <a
              href={activeShow.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#67c7f2] transition hover:text-white"
            >
              Open {activeShow.name} on YouTube
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Large Studio / Show Showcase Frame (with inline playable YouTube embed option!) */}
          <div className="relative mt-6 overflow-hidden rounded-3xl border border-white/15 bg-[#0b0f14]">
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr]">
              {/* Left Media Frame: Image or Live Embedded YouTube Player */}
              <div className="relative aspect-[16/10] w-full bg-black lg:aspect-auto lg:min-h-[470px]">
                {inlineVideoId === activeShow.featuredVideoId ? (
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${activeShow.featuredVideoId}?autoplay=1&rel=0&playsinline=1`}
                    title={`${activeShow.name} featured episode`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <>
                    <img
                      src={activeShow.image}
                      alt={activeShow.imageAlt}
                      width={1800}
                      height={1020}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030507]/90 via-[#030507]/25 to-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => setInlineVideoId(activeShow.featuredVideoId)}
                      aria-label={`Play featured ${activeShow.name} episode inline`}
                      className="group absolute inset-0 flex flex-col items-center justify-center gap-3"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#030507] shadow-xl transition duration-300 group-hover:scale-110 group-hover:bg-[#67c7f2]">
                        <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-white/25 bg-[#030507]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                        Play Featured Episode
                      </span>
                    </button>
                  </>
                )}
              </div>

              {/* Right Content Panel */}
              <div className="flex flex-col justify-between p-6 sm:p-9">
                <div>
                  <span className="inline-block rounded-md border border-[#149bdd]/40 bg-[#149bdd]/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#67c7f2]">
                    {activeShow.tag}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
                    {activeShow.tagline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#b0bac5] sm:text-base">
                    {activeShow.description}
                  </p>

                  {/* Real Show Metrics Grid */}
                  <div className="mt-7 grid grid-cols-2 gap-3">
                    {activeShow.stats.map((st) => (
                      <div
                        key={st.label}
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                      >
                        <div className="font-display text-xl font-semibold text-white sm:text-2xl">
                          {st.value}
                        </div>
                        <div className="mt-0.5 text-xs uppercase tracking-wider text-[#b0bac5]">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    data-text="Become a Guest"
                    onClick={() => onBookClick(activeShow.serviceValue)}
                    className="btn-slide btn-slide-cyan min-h-[46px] px-6 text-sm"
                  >
                    <span className="btn-slide-label">Become a Guest</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onPlayMedia({
                        kind: "youtube",
                        youtubeId: activeShow.featuredVideoId,
                        title: activeShow.name,
                        subtitle: activeShow.audienceFocus,
                        orientation: "landscape",
                        externalUrl: `https://www.youtube.com/watch?v=${activeShow.featuredVideoId}`,
                      })
                    }
                    className="btn-slide btn-slide-dark min-h-[46px] px-5 text-sm"
                  >
                    Open Fullscreen Player
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Light Contrast Band: Featured Episodes (Poddster .podcast-section white section with embedded YouTube triggers) */}
      <section
        id="episodes"
        className="overflow-hidden bg-white py-20 text-[#030507] sm:py-28"
      >
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0b6fa4]">
                Featured Episodes · Embedded YouTube
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#030507] sm:text-4xl">
                Recorded on our podcast sets
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(["All", "Clinical Coffee", "Business Couch Show"] as const).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setEpisodeFilter(tab)}
                    className={`min-h-[44px] rounded-full border px-4 text-sm font-medium transition ${
                      episodeFilter === tab
                        ? "border-[#030507] bg-[#030507] text-white"
                        : "border-black/15 bg-black/[0.03] text-[#030507] hover:border-black/35"
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Swiper Slider */}
          <div className="relative mt-10">
            <div ref={swiperContainerRef} className="swiper !overflow-visible">
              <div className="swiper-wrapper">
                {filteredEpisodes.map((ep) => (
                  <div key={ep.id} className="swiper-slide">
                    <article className="group relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-black/10 bg-[#0b0f14] shadow-lg sm:aspect-[16/9]">
                      <img
                        src={ep.thumbnail}
                        alt={`${ep.guest} on ${ep.show}`}
                        width={1280}
                        height={720}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030507] via-[#030507]/45 to-transparent"
                      />
                      <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-8">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full border border-white/25 bg-[#030507]/70 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                            {ep.show}
                          </span>
                          <a
                            href={ep.youtubeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${ep.guest} episode on YouTube`}
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#030507]/70 text-white backdrop-blur-md transition hover:border-[#67c7f2] hover:text-[#67c7f2]"
                          >
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        </div>

                        <div>
                          <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                            {ep.guest}
                          </h3>
                          <p className="mt-1 max-w-xl text-sm text-white/85 sm:text-base">
                            {ep.title}
                          </p>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
                            <div className="inline-flex items-center gap-2 text-xs text-white/90 sm:text-sm">
                              <CheckCircle2
                                className="h-4 w-4 text-[#67c7f2]"
                                aria-hidden="true"
                              />
                              <span>{ep.role}</span>
                            </div>

                            <button
                              type="button"
                              data-text="Watch Episode"
                              onClick={() =>
                                onPlayMedia({
                                  kind: "youtube",
                                  youtubeId: ep.youtubeId,
                                  title: `${ep.guest} · ${ep.show}`,
                                  subtitle: ep.title,
                                  orientation: "landscape",
                                  externalUrl: ep.youtubeUrl,
                                })
                              }
                              className="btn-slide btn-slide-cyan min-h-[44px] px-5 text-xs sm:text-sm"
                            >
                              <span className="btn-slide-label">
                                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                                Watch Episode
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                ref={prevBtnRef}
                type="button"
                aria-label="Previous episode"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-black/5 text-[#030507] transition hover:bg-[#030507] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                ref={nextBtnRef}
                type="button"
                aria-label="Next episode"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-black/5 text-[#030507] transition hover:bg-[#030507] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mid-Page Cyan Glow CTA Banner (Poddster .cta-grad adapted to SOCIIUM Cyan) */}
      <section className="relative overflow-hidden bg-[#030507] py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="cyan-glow-radial pointer-events-none absolute -bottom-24 left-1/2 h-[240px] w-[75%] -translate-x-1/2 rounded-full"
        />
        <div className="relative z-10 mx-auto max-w-2xl px-5 text-center sm:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#67c7f2]">
            Full Studio &amp; Repurposing
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Turn one recording into months of authority.
          </h2>
          <p className="mt-4 text-base text-[#b0bac5] sm:text-lg">
            Book a guest slot on Clinical Coffee or Business Couch Show, or reserve a
            dedicated studio batch for your hospital or founder team.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <button
              type="button"
              data-text="Reserve a Session"
              onClick={() => onBookClick("Business Couch Show (Guest / Sponsor)")}
              className="btn-slide btn-slide-cyan min-h-[48px] px-7 text-sm sm:text-base"
            >
              <span className="btn-slide-label">Reserve a Session</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
