import { useCallback, useEffect, useRef, useState } from "react";
import { MapPin, Maximize2, Pause, Play, Sparkles } from "lucide-react";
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
  const dioramaLayerRef = useRef<HTMLDivElement>(null);
  const hudLayerRef = useRef<HTMLButtonElement>(null);

  const [bgPlaying, setBgPlaying] = useState(true);
  const [glimpseShowId, setGlimpseShowId] = useState<
    "clinical-coffee" | "business-couch"
  >("clinical-coffee");
  const [heroInView, setHeroInView] = useState(true);
  const [userClosedGlimpse, setUserClosedGlimpse] = useState(false);

  const inlinePreviewPlaying = heroInView && !userClosedGlimpse;
  const isBusinessMood = glimpseShowId === "business-couch";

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
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.085,
        ease: "power3.out",
        clearProps: "transform",
      });

      if (bgLayerRef.current && heroRef.current) {
        gsap.to(bgLayerRef.current, {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.65,
          },
        });
      }

      if (dioramaLayerRef.current && heroRef.current) {
        gsap.to(dioramaLayerRef.current, {
          yPercent: 9,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.55,
          },
        });
      }
    },
    { scope: heroRef }
  );

  // 60fps compositor-only multi-plane depth parallax driven by cursor movement
  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    const dioX = dioramaLayerRef.current
      ? gsap.quickTo(dioramaLayerRef.current, "x", { duration: 0.65, ease: "power3.out" })
      : null;
    const dioY = dioramaLayerRef.current
      ? gsap.quickTo(dioramaLayerRef.current, "y", { duration: 0.65, ease: "power3.out" })
      : null;
    const hudX = hudLayerRef.current
      ? gsap.quickTo(hudLayerRef.current, "x", { duration: 0.55, ease: "power3.out" })
      : null;
    const hudY = hudLayerRef.current
      ? gsap.quickTo(hudLayerRef.current, "y", { duration: 0.55, ease: "power3.out" })
      : null;

    const handleMove = (e: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      dioX?.(nx * -22);
      dioY?.(ny * -14);
      hudX?.(nx * 14);
      hudY?.(ny * 9);
    };

    const handleLeave = () => {
      dioX?.(0);
      dioY?.(0);
      hudX?.(0);
      hudY?.(0);
    };

    root.addEventListener("pointermove", handleMove);
    root.addEventListener("pointerleave", handleLeave);
    return () => {
      root.removeEventListener("pointermove", handleMove);
      root.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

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
      className="relative w-full overflow-hidden bg-[#030507] pt-5 pb-4 sm:pt-7 lg:flex lg:min-h-[calc(100svh-84px)] lg:flex-col lg:justify-between lg:pt-8 lg:pb-6"
    >
      {/* Layer 1: Deep Studio Motion Film & Dynamic Show-Mood Volumetric Halo */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <AutoPlayVideo
          onVideoElement={handleHeroVideoRef}
          manualPaused={!bgPlaying}
          src="/sociium-hero-film.mp4"
          poster="/hero-clinical-coffee-diorama.jpg"
          preload="auto"
          className="h-full w-full scale-105 object-cover object-center opacity-20 mix-blend-screen"
        />
      </div>

      {/* Layer 2: Bespoke Full-Width Nano Banana 3D Studio Diorama with Mood Crossfade */}
      <div
        ref={dioramaLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 scale-[1.06] overflow-hidden will-change-transform"
      >
        <img
          src="/hero-clinical-coffee-diorama.jpg"
          alt=""
          width={1920}
          height={1080}
          className={`absolute inset-0 h-full w-full object-cover object-[76%_28%] transition-opacity duration-700 ease-out sm:object-[72%_center] lg:object-right ${
            isBusinessMood ? "opacity-0" : "opacity-100"
          }`}
        />
        <img
          src="/hero-business-couch-diorama.jpg"
          alt=""
          width={1920}
          height={1080}
          className={`absolute inset-0 h-full w-full object-cover object-[76%_28%] transition-opacity duration-700 ease-out sm:object-[72%_center] lg:object-right ${
            isBusinessMood ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      {/* Layer 2b: Precision Scrims Preserving Pure Obsidian Contrast on Left + Luminous Sculpture on Right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#030507] via-[#030507]/85 via-40% to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030507] via-transparent via-35% to-[#030507]/65"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-24 top-12 h-[420px] w-[420px] rounded-full blur-3xl transition-colors duration-700 lg:h-[580px] lg:w-[580px] ${
          isBusinessMood ? "bg-amber-500/15" : "bg-[#67c7f2]/15"
        }`}
      />

      {/* Full-Width Architectural Viewport Frame Lines + Corner Crosshairs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-4 left-3 right-3 hidden border-x border-white/[0.08] lg:block xl:left-6 xl:right-6"
      >
        <span className="absolute -left-[4px] top-0 font-mono text-[10px] leading-none text-[#67c7f2]/60">
          +
        </span>
        <span className="absolute -right-[4px] top-0 font-mono text-[10px] leading-none text-[#67c7f2]/60">
          +
        </span>
        <span className="absolute bottom-0 -left-[4px] font-mono text-[10px] leading-none text-[#67c7f2]/60">
          +
        </span>
        <span className="absolute -right-[4px] bottom-0 font-mono text-[10px] leading-none text-[#67c7f2]/60">
          +
        </span>
      </div>

      {/* Edge-to-Edge Interactive Stage Content */}
      <div className="relative z-20 flex w-full flex-1 flex-col justify-between px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Top Row: Studio Status Pill + Interactive Counter-Parallax Mood Switcher */}
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b0f14]/75 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-xl sm:text-xs">
            <span
              className={`h-2 w-2 animate-pulse rounded-full transition-colors duration-500 ${
                isBusinessMood ? "bg-amber-400" : "bg-[#67c7f2]"
              }`}
              aria-hidden="true"
            />
            <span>Hyderabad Studio · Broadcast &amp; AI Systems</span>
          </div>

          <button
            ref={hudLayerRef}
            type="button"
            onClick={() => {
              setGlimpseShowId(isBusinessMood ? "clinical-coffee" : "business-couch");
              setUserClosedGlimpse(false);
            }}
            aria-label="Toggle hero studio mood between Clinical Coffee and Business Couch Show"
            className="app-tap hidden min-h-[44px] items-center gap-3 rounded-full border border-white/15 bg-[#030507]/70 px-4 py-1.5 backdrop-blur-xl transition hover:border-white/35 will-change-transform lg:inline-flex"
          >
            <div className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
              {[0.05, 0.25, 0.15, 0.45, 0.2].map((delay, i) => (
                <span
                  key={i}
                  style={{ animationDelay: `${delay}s` }}
                  className={`eq-bar h-3.5 w-0.5 rounded-full ${
                    isBusinessMood ? "bg-amber-400" : "bg-[#67c7f2]"
                  }`}
                />
              ))}
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/90">
              {isBusinessMood
                ? "Stage 02 · Business Couch Optics"
                : "Stage 01 · Clinical Coffee Acoustic"}
            </span>
            <Sparkles
              className={`h-3.5 w-3.5 transition-colors duration-500 ${
                isBusinessMood ? "text-amber-400" : "text-[#67c7f2]"
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Center / Bottom Asymmetric Stage: Editorial Anchor Left + Sleek Floating Mini-Cinema Right */}
        <div className="mt-6 flex flex-col justify-between gap-7 sm:mt-8 lg:mt-auto lg:flex-row lg:items-end lg:gap-10 lg:pt-12">
          {/* Left Hero Typography Anchor (Never boxed; pure dark negative space against diorama) */}
          <div className="max-w-2xl xl:max-w-3xl">
            <h1 className="hero-stagger font-display text-[2.15rem] font-semibold leading-[1.01] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.95rem] xl:text-[4.65rem]">
              Podcasts, Doctor Media &amp; Digital Systems Built to Lead.
            </h1>

            <p className="hero-stagger mt-3.5 max-w-xl text-sm leading-relaxed text-[#d4dce5] sm:mt-4 sm:text-base lg:mt-5 lg:text-lg">
              Home of{" "}
              <strong className="font-semibold text-white">Clinical Coffee</strong>{" "}
              (30.6K+ subs) and{" "}
              <strong className="font-semibold text-white">
                The Business Couch Show
              </strong>{" "}
              (16.3K+ subs). Studio podcasts, doctor reels, branding, and D2C/B2B websites.
            </p>

            {/* Quick Interactive App Hub Chips on Mobile & Tablet */}
            <div className="hero-stagger -mx-4 mt-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:-mx-8 sm:px-8 lg:hidden">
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
            <div className="hero-stagger mt-4 flex flex-wrap items-center gap-3 text-xs text-white/90 sm:mt-6 sm:gap-5 sm:text-sm lg:mt-7">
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

          {/* Right Bottom Corner: Compact Smoked-Glass On-Air 4K Portal */}
          <div className="hero-stagger w-full md:max-w-[540px] lg:w-[415px] xl:w-[450px]">
            <Tilt3DCard
              disabled={inlinePreviewPlaying}
              className={`overflow-hidden rounded-2xl border p-2.5 backdrop-blur-2xl transition-colors duration-500 sm:rounded-3xl sm:p-3.5 ${
                isBusinessMood
                  ? "border-amber-400/25 bg-[#07090d]/85"
                  : "border-[#67c7f2]/25 bg-[#07090d]/85"
              }`}
            >
              {/* Dual-Show Mood Morph Switcher */}
              <div className="flex items-center justify-between gap-2 pb-2.5">
                <div
                  role="tablist"
                  aria-label="Preview flagship podcast inside hero"
                  className="grid flex-1 grid-cols-2 gap-1 rounded-full border border-white/15 bg-[#030507]/85 p-1"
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
                  className="app-tap flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#030507]/80 text-white transition hover:border-[#67c7f2] hover:text-[#67c7f2]"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Compact Latest 4K Episode Embed Viewport */}
              <div
                className={`relative w-full overflow-hidden rounded-xl border border-white/15 bg-black ${
                  inlinePreviewPlaying
                    ? "aspect-[16/10] min-h-[215px]"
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

              {/* Frosted Live Metrics & Listening Platforms Bar */}
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#030507]/65 px-3 py-1.5 text-xs">
                <div>
                  <span className="font-display font-semibold text-white">
                    {glimpseShow.stats[0].value}
                  </span>{" "}
                  <span className="text-[#b0bac5]">{glimpseShow.stats[0].label}</span>
                  <span className="mx-1.5 text-white/30">·</span>
                  <span
                    className={`font-display font-semibold transition-colors duration-500 ${
                      isBusinessMood ? "text-amber-400" : "text-[#67c7f2]"
                    }`}
                  >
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

      {/* Bottom Seamless Full-Width Marquee Strip */}
      <div className="marquee-wrapper relative z-20 mt-6 w-full border-t border-white/15 bg-[#030507]/70 pt-3.5 backdrop-blur-md lg:mt-8 lg:pt-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#030507] to-transparent lg:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#030507] to-transparent lg:w-20"
        />
        <div className="marquee-track flex w-max items-center gap-8 pb-2 text-xs font-medium uppercase tracking-[0.18em] text-[#9fb0c2] lg:text-sm">
          {[...HERO_MARQUEE_ITEMS, ...HERO_MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span className="transition-colors hover:text-white">{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#149bdd]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
