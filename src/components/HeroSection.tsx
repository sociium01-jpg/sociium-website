import { useCallback, useEffect, useRef, useState } from "react";
import { MapPin, Maximize2, Pause, Play } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  HERO_MARQUEE_ITEMS,
  PODCAST_EPISODES,
  PODCAST_SHOWS,
  type PodcastEpisode,
  type ServiceInterest,
} from "../data/sociiumData";
import { AutoPlayVideo } from "./AutoPlayVideo";
import { Tilt3DCard } from "./Tilt3DCard";
import { YouTubeEmbedFrame } from "./YouTubeEmbedFrame";
import { PodcastPlatformBadges } from "./PodcastPlatformBadges";
import type { LightboxMedia } from "./VideoLightboxModal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface HeroSectionProps {
  episodes?: PodcastEpisode[];
  onBookClick: (interest: ServiceInterest) => void;
  onPlayMedia: (media: LightboxMedia) => void;
}

export function HeroSection({
  episodes = PODCAST_EPISODES,
  onBookClick,
  onPlayMedia,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);

  const [bgPlaying, setBgPlaying] = useState(true);
  const [glimpseShowId, setGlimpseShowId] = useState<
    "clinical-coffee" | "business-couch"
  >("clinical-coffee");
  const [heroInView, setHeroInView] = useState(true);
  const [userClosedGlimpse, setUserClosedGlimpse] = useState(false);

  const inlinePreviewPlaying = heroInView && !userClosedGlimpse;

  const glimpseShow =
    PODCAST_SHOWS.find((s) => s.id === glimpseShowId) ?? PODCAST_SHOWS[0];

  const latestGlimpseEpisode = episodes.find(
    (ep) => ep.show === glimpseShow.name
  );
  const glimpseVideoId =
    latestGlimpseEpisode?.youtubeId ?? glimpseShow.featuredVideoId;
  const glimpsePoster = latestGlimpseEpisode?.thumbnail ?? glimpseShow.image;
  const glimpseTitle = latestGlimpseEpisode
    ? `Latest · ${latestGlimpseEpisode.guest}`
    : `${glimpseShow.name} latest episode`;

  const handleHeroVideoRef = useCallback((el: HTMLVideoElement | null) => {
    bgVideoRef.current = el;
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroInView(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".hero-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
      });

      if (bgLayerRef.current && heroRef.current) {
        gsap.to(bgLayerRef.current, {
          yPercent: 18,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
    },
    { scope: heroRef }
  );

  const toggleHeroVideo = () => {
    const vid = bgVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setBgPlaying(true);
    } else {
      vid.pause();
      setBgPlaying(false);
    }
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-[#030507] pt-6 pb-4 sm:pt-8 md:py-10 lg:flex lg:min-h-[calc(100svh-88px)] lg:flex-col lg:justify-between lg:pt-14 lg:pb-7"
    >
      {/* Full-Bleed Edge-to-Edge Studio Film Backdrop with Scroll Parallax */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <AutoPlayVideo
          onVideoElement={handleHeroVideoRef}
          manualPaused={!bgPlaying}
          src="/sociium-hero-film.mp4"
          poster="/clinical-coffee-studio.jpg"
          preload="auto"
          className="h-full w-full scale-105 object-cover object-center opacity-50 sm:opacity-55 lg:opacity-65"
        />
        {/* Multi-layer contrast scrims keeping crisp WCAG AAA readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#030507] via-[#030507]/85 to-[#030507]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030507] via-transparent to-[#030507]/80" />
        <div className="cyan-glow-radial absolute -right-20 top-10 h-[380px] w-[380px] rounded-full opacity-75 lg:h-[520px] lg:w-[520px]" />
      </div>

      {/* Foreground Content + Liquid-Glass Interactive Podcast Glimpse Portal */}
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-7 md:gap-9 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          {/* Left Headline & Controls */}
          <div>
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b0f14]/75 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#67c7f2] backdrop-blur-md sm:text-xs">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#67c7f2]" aria-hidden="true" />
              Hyderabad Studio · Podcasts &amp; Digital Systems
            </div>

            <h1 className="hero-stagger mt-3.5 font-display text-[2rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-4xl md:text-[2.75rem] lg:mt-4 lg:text-[3.85rem] lg:leading-[1.02]">
              Podcasts, Doctor Media &amp; Digital Systems Built to Lead.
            </h1>

            <p className="hero-stagger mt-3 max-w-xl text-sm leading-relaxed text-[#d4dce5] sm:mt-4 sm:text-base lg:mt-5 lg:text-lg">
              Home of <strong className="font-semibold text-white">Clinical Coffee</strong> (30.6K+ subs) and{" "}
              <strong className="font-semibold text-white">The Business Couch Show</strong> (16.3K+ subs). Studio podcasts, doctor reels, branding, and D2C/B2B websites.
            </p>

            {/* Quick Interactive App Hub Chips on Mobile & Tablet */}
            <div className="hero-stagger -mx-4 mt-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:-mx-6 sm:px-6 lg:hidden">
              {[
                { label: "Clinical Coffee", href: "#podcasts" },
                { label: "Business Couch", href: "#podcasts" },
                { label: "Doctor Reels", href: "#doctor-reels" },
                { label: "Doctor Branding", href: "#doctor-branding" },
                { label: "D2C & B2B Web", href: "#websites" },
                { label: "Journal", href: "#journal" },
              ].map((chip) => (
                <a
                  key={chip.label}
                  href={chip.href}
                  className="app-tap inline-flex min-h-[44px] shrink-0 snap-start items-center rounded-full border border-white/20 bg-[#0b0f14]/80 px-3.5 text-xs font-medium text-white backdrop-blur-md hover:border-[#67c7f2]"
                >
                  {chip.label}
                </a>
              ))}
            </div>

            <div className="hero-stagger mt-4 flex flex-wrap items-center gap-2.5 sm:mt-5 sm:gap-3.5 lg:mt-7">
              <button
                type="button"
                data-text="Book Podcast / Shoot"
                onClick={() => onBookClick("Clinical Coffee Podcast (Guest / Hospital)")}
                className="btn-slide btn-slide-cyan app-tap min-h-[46px] flex-1 px-5 text-xs sm:flex-none sm:px-7 sm:text-sm lg:min-h-[48px] lg:text-base"
              >
                <span className="btn-slide-label">Book Podcast / Shoot</span>
              </button>

              <a
                href="#podcasts"
                data-text="Explore Shows"
                className="btn-slide btn-slide-white app-tap min-h-[46px] flex-1 px-5 text-xs sm:flex-none sm:px-7 sm:text-sm lg:min-h-[48px] lg:text-base"
              >
                <span className="btn-slide-label">Explore Shows</span>
              </a>
            </div>

            {/* Locations + Ambient Backdrop Control */}
            <div className="hero-stagger mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-white/90 sm:mt-6 sm:text-sm lg:mt-7">
              <div className="flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md sm:h-8 sm:w-8">
                    <MapPin className="h-3.5 w-3.5 text-[#67c7f2] sm:h-4 sm:w-4" aria-hidden="true" />
                  </span>
                  <span>Hyderabad Studio</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md sm:h-8 sm:w-8">
                    <MapPin className="h-3.5 w-3.5 text-[#67c7f2] sm:h-4 sm:w-4" aria-hidden="true" />
                  </span>
                  <span>Serving Across India</span>
                </div>
              </div>

              <button
                type="button"
                onClick={toggleHeroVideo}
                aria-label={bgPlaying ? "Pause hero video" : "Play hero video"}
                className="app-tap inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 bg-[#0b0f14]/75 px-3 text-xs font-medium text-white backdrop-blur-md transition hover:border-[#67c7f2]"
              >
                {bgPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-[#67c7f2]" aria-hidden="true" />
                    <span>Pause Backdrop</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-[#67c7f2]" aria-hidden="true" />
                    <span>Play Backdrop</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Liquid-Glass Podcast Glimpse Portal */}
          <div className="hero-stagger w-full md:max-w-[600px] lg:max-w-none">
            <Tilt3DCard
              disabled={inlinePreviewPlaying}
              className={`overflow-hidden rounded-2xl border border-white/20 p-3 sm:rounded-3xl sm:p-4 ${
                inlinePreviewPlaying ? "bg-[#0b0f14]" : "liquid-glass"
              }`}
            >
              {/* Top Glimpse Switcher */}
              <div className="flex items-center justify-between gap-2 pb-3">
                <div
                  role="tablist"
                  aria-label="Preview flagship podcast inside hero"
                  className="grid flex-1 grid-cols-2 gap-1 rounded-full border border-white/15 bg-[#030507]/70 p-1"
                >
                  {PODCAST_SHOWS.map((show) => {
                    const active = show.id === glimpseShowId;
                    return (
                      <button
                        key={show.id}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => {
                          setGlimpseShowId(show.id);
                          setUserClosedGlimpse(false);
                        }}
                        className={`app-tap min-h-[44px] whitespace-nowrap rounded-full px-2.5 text-[11px] font-semibold transition sm:px-3 sm:text-xs ${
                          active
                            ? "bg-white text-[#030507] shadow-sm"
                            : "text-[#c3cdd8] hover:text-white"
                        }`}
                      >
                        <span className="sm:hidden">
                          {show.id === "business-couch" ? "Business Couch" : show.name}
                        </span>
                        <span className="hidden sm:inline">{show.name}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onPlayMedia({
                      kind: "youtube",
                      youtubeId: glimpseVideoId,
                      title: `${glimpseShow.name} · ${glimpseTitle}`,
                      subtitle: latestGlimpseEpisode?.title ?? glimpseShow.tagline,
                      orientation: "landscape",
                      externalUrl:
                        latestGlimpseEpisode?.youtubeUrl ?? glimpseShow.channelUrl,
                    })
                  }
                  aria-label={`Open ${glimpseShow.name} fullscreen player`}
                  className="app-tap flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#030507]/70 text-white transition hover:border-[#67c7f2] hover:text-[#67c7f2]"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Podcast Studio Preview Frame / Instant Latest Player */}
              <div
                className={`relative w-full overflow-hidden rounded-xl border border-white/15 bg-black ${
                  inlinePreviewPlaying
                    ? "aspect-[4/3] min-h-[260px] sm:aspect-[16/10] sm:min-h-[280px]"
                    : "aspect-[16/10]"
                }`}
              >
                {inlinePreviewPlaying ? (
                  <YouTubeEmbedFrame
                    key={glimpseVideoId}
                    youtubeId={glimpseVideoId}
                    title={glimpseTitle}
                    poster={glimpsePoster}
                    fallbackPoster={glimpseShow.image}
                    onClose={() => setUserClosedGlimpse(true)}
                    compact
                  />
                ) : (
                  <>
                    <img
                      src={glimpsePoster}
                      alt={latestGlimpseEpisode?.title ?? glimpseShow.imageAlt}
                      width={1800}
                      height={1020}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030507]/90 via-[#030507]/20 to-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => setUserClosedGlimpse(false)}
                      aria-label={`Play ${glimpseShow.name} podcast glimpse`}
                      className="app-tap group/btn absolute inset-0 flex flex-col items-center justify-center gap-2"
                    >
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#030507] shadow-2xl transition duration-300 group-hover/btn:scale-110 group-hover/btn:bg-[#67c7f2]">
                        <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-white/25 bg-[#030507]/80 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                        Play Podcast Glimpse
                      </span>
                    </button>
                  </>
                )}
              </div>

              {/* Frosted Live Metrics & Listening Platforms Bar inside Hero Card */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-[#030507]/55 px-3.5 py-2 text-xs">
                <div>
                  <span className="font-display font-semibold text-white">
                    {glimpseShow.stats[0].value}
                  </span>{" "}
                  <span className="text-[#b0bac5]">{glimpseShow.stats[0].label}</span>
                  <span className="mx-2 text-white/30">·</span>
                  <span className="font-display font-semibold text-[#67c7f2]">
                    {glimpseShow.stats[1].value}
                  </span>{" "}
                  <span className="text-[#b0bac5]">{glimpseShow.stats[1].label}</span>
                </div>
                {glimpseShow.platforms && glimpseShow.platforms.length > 0 ? (
                  <PodcastPlatformBadges
                    platforms={glimpseShow.platforms}
                    showName={glimpseShow.name}
                    variant="icons"
                  />
                ) : (
                  <span className="hidden text-[11px] font-semibold uppercase tracking-wider text-[#67c7f2] sm:inline">
                    4K Set
                  </span>
                )}
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>

      {/* Bottom Seamless Marquee Strip */}
      <div className="marquee-wrapper relative z-10 mt-6 border-t border-white/15 bg-[#030507]/60 pt-4 backdrop-blur-sm lg:mt-10 lg:pt-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#030507] to-transparent lg:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#030507] to-transparent lg:w-20"
        />
        <div className="marquee-track flex items-center gap-8 lg:gap-10">
          {[...HERO_MARQUEE_ITEMS, ...HERO_MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-8 whitespace-nowrap font-display text-xs font-medium uppercase tracking-[0.12em] text-white/75 sm:text-sm lg:gap-10"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#149bdd]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
