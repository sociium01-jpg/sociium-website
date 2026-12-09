import { useEffect, useRef, useState } from "react";
import Swiper from "swiper";
import { EffectCoverflow, Navigation } from "swiper/modules";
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
import { Tilt3DCard } from "./Tilt3DCard";
import { YouTubeEmbedFrame } from "./YouTubeEmbedFrame";
import type { LightboxMedia } from "./VideoLightboxModal";
import { observeRevealGroup } from "../utils/revealOnView";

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

  const sectionRef = useRef<HTMLElement>(null);
  const episodesSectionRef = useRef<HTMLElement>(null);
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
    const c2 = observeRevealGroup(sectionRef.current, ".podcast-stat-tile", {
      y: 34,
      scale: 0.94,
      stagger: 0.1,
    });
    return () => {
      c2();
    };
  }, [activeShowId]);

  useEffect(() => {
    const c1 = observeRevealGroup(episodesSectionRef.current, ".episodes-header-anim", {
      y: 34,
      scale: 0.96,
    });
    const c2 = observeRevealGroup(episodesSectionRef.current, ".episode-slide-card", {
      y: 42,
      scale: 0.94,
      stagger: 0.09,
    });
    return () => {
      c1();
      c2();
    };
  }, [episodeFilter]);

  useEffect(() => {
    if (!swiperContainerRef.current) return;
    swiperInstanceRef.current?.destroy(true, true);
    swiperInstanceRef.current = new Swiper(swiperContainerRef.current, {
      modules: [Navigation, EffectCoverflow],
      effect: "coverflow",
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: 1.08,
      spaceBetween: 16,
      coverflowEffect: {
        rotate: 8,
        stretch: 0,
        depth: 55,
        modifier: 1,
        slideShadows: false,
      },
      navigation: {
        prevEl: prevBtnRef.current,
        nextEl: nextBtnRef.current,
      },
      breakpoints: {
        640: {
          slidesPerView: 1.38,
          spaceBetween: 20,
          centeredSlides: true,
        },
        768: {
          slidesPerView: 1.6,
          spaceBetween: 24,
          centeredSlides: true,
        },
        1024: {
          slidesPerView: 2.05,
          spaceBetween: 28,
          centeredSlides: true,
        },
      },
    });
    return () => {
      swiperInstanceRef.current?.destroy(true, true);
    };
  }, [episodeFilter]);

  return (
    <>
      {/* 1. Flagship Podcast Switcher with Liquid Glass + Verified Live Analytics + Working Inline Embed */}
      <section
        id="podcasts"
        ref={sectionRef}
        className="relative overflow-hidden border-t border-white/10 bg-[#030507] py-12 sm:py-16 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="cyan-glow-radial pointer-events-none absolute -left-24 top-1/3 h-[340px] w-[340px] rounded-full opacity-45"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#67c7f2]">
              Flagship SOCIIUM Podcasts · Verified Channel Reach
            </span>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:mt-3 sm:text-4xl lg:text-5xl">
              Clinical Coffee &amp; The Business Couch Show
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#b0bac5] sm:mt-4 sm:text-base lg:text-lg">
              Two signature video podcast platforms recorded in our studio. Built to
              turn doctor knowledge and founder journeys into lasting authority.
            </p>
          </div>

          {/* App-style segmented toggle on mobile/tablet + External Link */}
          <div
            role="tablist"
            aria-label="Select flagship podcast show"
            className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:pt-5 lg:mt-10"
          >
            <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/15 bg-[#0b0f14] p-1 sm:flex sm:gap-2 sm:border-0 sm:bg-transparent sm:p-0">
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
                    className={`studio-tab-btn app-tap text-xs sm:text-sm ${isActive ? "is-active" : ""}`}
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
              className="app-tap inline-flex min-h-[44px] items-center justify-center gap-2 self-start text-xs font-medium text-[#67c7f2] transition hover:text-white sm:self-auto sm:text-sm"
            >
              Open {activeShow.name} on YouTube
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Glass Showcase Frame: Flattens cleanly whenever inline video is active */}
          <Tilt3DCard
            maxTiltDeg={2.2}
            disabled={Boolean(inlineVideoId)}
            className={`relative mt-4 overflow-hidden rounded-2xl border border-white/15 sm:mt-6 sm:rounded-3xl ${
              inlineVideoId ? "bg-[#0b0f14]" : "liquid-glass"
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-[1.08fr_0.92fr] lg:grid-cols-[1.15fr_0.85fr]">
              {/* Left Media Frame: Guaranteed explicit sizing + YouTubeEmbedFrame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black sm:aspect-[16/9] md:aspect-auto md:h-full md:min-h-[420px] lg:min-h-[490px]">
                {inlineVideoId === activeShow.featuredVideoId ? (
                  <YouTubeEmbedFrame
                    youtubeId={activeShow.featuredVideoId}
                    title={`${activeShow.name} featured episode`}
                    poster={activeShow.image}
                    onClose={() => setInlineVideoId(null)}
                    closeLabel="Close inline episode player"
                  />
                ) : (
                  <>
                    <img
                      src={activeShow.image}
                      alt={activeShow.imageAlt}
                      width={1800}
                      height={1020}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030507]/90 via-[#030507]/25 to-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => setInlineVideoId(activeShow.featuredVideoId)}
                      aria-label={`Play featured ${activeShow.name} episode inline`}
                      className="app-tap group/play absolute inset-0 flex flex-col items-center justify-center gap-2.5"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#030507] shadow-2xl transition duration-300 group-hover/play:scale-110 group-hover/play:bg-[#67c7f2]">
                        <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-white/25 bg-[#030507]/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                        Play Featured Episode
                      </span>
                    </button>
                  </>
                )}
              </div>

              {/* Right Content + Live Analytics Panel */}
              <div className="flex flex-col justify-between p-4 sm:p-6 lg:p-9">
                <div>
                  <span className="inline-block rounded-md border border-[#149bdd]/45 bg-[#149bdd]/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#67c7f2] sm:text-xs">
                    {activeShow.tag}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold leading-tight text-white sm:mt-4 sm:text-2xl lg:text-3xl">
                    {activeShow.tagline}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#c6d0db] sm:mt-3 sm:text-sm lg:text-base">
                    {activeShow.description}
                  </p>

                  {/* Real Verified Show Metrics Grid */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-3 lg:mt-7">
                    {activeShow.stats.map((st) => (
                      <div
                        key={st.label}
                        className="podcast-stat-tile rounded-xl border border-white/15 bg-white/[0.04] p-2.5 backdrop-blur-md transition duration-200 hover:border-[#67c7f2]/55 hover:bg-white/[0.07] sm:p-3.5"
                      >
                        <div className="font-display text-lg font-semibold text-white sm:text-xl lg:text-2xl">
                          {st.value}
                        </div>
                        <div className="mt-0.5 text-[10px] uppercase tracking-wider text-[#b0bac5] sm:text-xs">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-7 sm:gap-3 lg:mt-8">
                  <button
                    type="button"
                    data-text="Become a Guest"
                    onClick={() => onBookClick(activeShow.serviceValue)}
                    className="btn-slide btn-slide-cyan app-tap min-h-[46px] flex-1 px-5 text-xs sm:flex-none sm:px-6 sm:text-sm"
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
                    className="btn-slide btn-slide-dark app-tap min-h-[46px] flex-1 px-4 text-xs sm:flex-none sm:px-5 sm:text-sm"
                  >
                    <span className="btn-slide-label">Open Fullscreen Player</span>
                  </button>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </section>

      {/* 2. Interactive 3D Coverflow Episodes Band */}
      <section
        id="episodes"
        ref={episodesSectionRef}
        className="overflow-hidden bg-white py-12 text-[#030507] sm:py-16 lg:py-28"
      >
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="episodes-header-anim flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0b6fa4]">
                Featured Episodes · 3D Interactive Stage
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#030507] sm:mt-2 sm:text-3xl lg:text-4xl">
                Recorded on our podcast sets
              </h2>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {(["All", "Clinical Coffee", "Business Couch Show"] as const).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setEpisodeFilter(tab)}
                    className={`app-tap min-h-[44px] shrink-0 rounded-full border px-4 text-xs font-medium transition sm:text-sm ${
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

          {/* 3D Coverflow Swiper Slider */}
          <div className="relative mt-6 sm:mt-8 lg:mt-10">
            <div ref={swiperContainerRef} className="swiper !overflow-visible">
              <div className="swiper-wrapper">
                {filteredEpisodes.map((ep) => (
                  <div key={ep.id} className="swiper-slide">
                    <Tilt3DCard
                      lightMode
                      className="episode-slide-card overflow-hidden rounded-2xl border border-black/10 bg-[#0b0f14] shadow-xl sm:rounded-3xl"
                    >
                      <article className="relative aspect-[4/3] w-full sm:aspect-[16/9]">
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
                        <div className="absolute inset-0 z-10 flex flex-col justify-between p-4 sm:p-6 lg:p-8">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-full border border-white/25 bg-[#030507]/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md sm:px-3.5 sm:text-xs">
                                {ep.show}
                              </span>
                              <span className="rounded-full border border-[#67c7f2]/40 bg-[#149bdd]/20 px-3 py-1 text-[11px] font-semibold text-[#67c7f2] backdrop-blur-md sm:text-xs">
                                {ep.metric}
                              </span>
                            </div>
                            <a
                              href={ep.youtubeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open ${ep.guest} episode on YouTube`}
                              className="app-tap flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#030507]/75 text-white backdrop-blur-md transition hover:border-[#67c7f2] hover:text-[#67c7f2]"
                            >
                              <ExternalLink className="h-4 w-4" aria-hidden="true" />
                            </a>
                          </div>

                          <div>
                            <h3 className="font-display text-lg font-semibold text-white sm:text-2xl lg:text-3xl">
                              {ep.guest}
                            </h3>
                            <p className="mt-0.5 line-clamp-2 max-w-xl text-xs text-white/85 sm:mt-1 sm:text-sm lg:text-base">
                              {ep.title}
                            </p>

                            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-3 sm:mt-4 sm:gap-4 sm:pt-4">
                              <div className="inline-flex items-center gap-2 text-xs text-white/90 sm:text-sm">
                                <CheckCircle2
                                  className="h-4 w-4 shrink-0 text-[#67c7f2]"
                                  aria-hidden="true"
                                />
                                <span className="line-clamp-1">{ep.role}</span>
                              </div>

                              <button
                                type="button"
                                data-text="Watch Episode"
                                onClick={() =>
                                  onPlayMedia({
                                    kind: "youtube",
                                    youtubeId: ep.youtubeId,
                                    title: `${ep.guest} · ${ep.show}`,
                                    subtitle: `${ep.title} (${ep.metric})`,
                                    orientation: "landscape",
                                    externalUrl: ep.youtubeUrl,
                                  })
                                }
                                className="btn-slide btn-slide-cyan app-tap min-h-[46px] px-4 text-xs sm:px-5 sm:text-sm"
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
                    </Tilt3DCard>
                  </div>
                ))}
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="mt-4 flex items-center justify-between gap-3 sm:mt-6">
              <span className="text-xs font-medium text-[#4b5563]">
                Drag or tap arrows to explore Featured Episodes
              </span>
              <div className="flex items-center gap-2.5 sm:gap-3">
                <button
                  ref={prevBtnRef}
                  type="button"
                  aria-label="Previous episode"
                  className="app-tap flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-black/5 text-[#030507] transition hover:bg-[#030507] hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  ref={nextBtnRef}
                  type="button"
                  aria-label="Next episode"
                  className="app-tap flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-black/5 text-[#030507] transition hover:bg-[#030507] hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mid-Page Cyan Glow CTA Banner */}
      <section className="relative overflow-hidden bg-[#030507] py-12 sm:py-16 lg:py-24">
        <div
          aria-hidden="true"
          className="cyan-glow-radial pointer-events-none absolute -bottom-24 left-1/2 h-[200px] w-[75%] -translate-x-1/2 rounded-full lg:h-[240px]"
        />
        <div className="relative z-10 mx-auto max-w-2xl px-4 text-center sm:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#67c7f2]">
            Full Studio &amp; Repurposing
          </span>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:mt-3 sm:text-4xl lg:text-5xl">
            Turn one recording into months of authority.
          </h2>
          <p className="mt-3 text-sm text-[#b0bac5] sm:mt-4 sm:text-base lg:text-lg">
            Book a guest slot on Clinical Coffee or Business Couch Show, or reserve a
            dedicated studio batch for your hospital or founder team.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3.5 sm:mt-8">
            <button
              type="button"
              data-text="Reserve a Session"
              onClick={() => onBookClick("Business Couch Show (Guest / Sponsor)")}
              className="btn-slide btn-slide-cyan app-tap min-h-[46px] px-7 text-sm sm:min-h-[48px] sm:text-base"
            >
              <span className="btn-slide-label">Reserve a Session</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
