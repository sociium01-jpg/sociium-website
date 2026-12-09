import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check, Play, Plus } from "lucide-react";
import {
  FAQ_ITEMS,
  WEB_SHOWCASE_TRACKS,
  type ServiceInterest,
} from "../data/sociiumData";
import { AutoPlayVideo } from "./AutoPlayVideo";
import { Tilt3DCard } from "./Tilt3DCard";
import type { LightboxMedia } from "./VideoLightboxModal";
import { bindParallaxCardDrift, observeRevealGroup } from "../utils/revealOnView";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface WebsitesSectionProps {
  onBookClick: (interest: ServiceInterest) => void;
  onPlayMedia: (media: LightboxMedia) => void;
}

export function WebsitesSection({
  onBookClick,
  onPlayMedia,
}: WebsitesSectionProps) {
  const [activeTrackId, setActiveTrackId] = useState<"d2c" | "b2b">("d2c");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const animGridRef = useRef<HTMLElement>(null);
  const largeAnimRef = useRef<HTMLElement>(null);

  const activeTrack =
    WEB_SHOWCASE_TRACKS.find((t) => t.id === activeTrackId) ??
    WEB_SHOWCASE_TRACKS[0];

  useEffect(() => {
    const cleanReveal = observeRevealGroup(animGridRef.current, ".web-clip-anim", {
      y: 42,
      scale: 0.94,
      stagger: 0.11,
    });
    const cleanDrift = bindParallaxCardDrift(animGridRef.current, ".web-clip-drift");
    return () => {
      cleanReveal();
      cleanDrift();
    };
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        gsap.from(".anim-row-1", {
          x: -90,
          scrollTrigger: {
            trigger: animGridRef.current,
            start: "top bottom",
            end: "top top",
            scrub: 0.8,
          },
        });
        gsap.from(".anim-row-2", {
          x: 90,
          scrollTrigger: {
            trigger: animGridRef.current,
            start: "top bottom",
            end: "top top",
            scrub: 0.8,
          },
        });
        gsap.from(".anim-center-card", {
          scale: 0.92,
          y: 36,
          scrollTrigger: {
            trigger: animGridRef.current,
            start: "top 85%",
            end: "center center",
            scrub: 0.8,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: animGridRef }
  );

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap
        .timeline({
          scrollTrigger: {
            trigger: largeAnimRef.current,
            start: "top 80%",
            once: true,
          },
        })
        .from(".large-anim-circle", {
          scale: 0.35,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
        })
        .from(
          ".large-anim-line",
          {
            y: 32,
            opacity: 0,
            stagger: 0.12,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.5"
        );
    },
    { scope: largeAnimRef }
  );

  return (
    <>
      {/* 1. Light Showcase Band: Websites for D2C & B2B (placed last before Journal, per brief) */}
      <section
        id="websites"
        ref={animGridRef}
        className="overflow-hidden bg-white py-12 text-[#030507] sm:py-16 lg:py-28"
      >
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {/* Top Scroll Collage Strips (desktop visual strip) */}
          <div className="anim-row-1 mb-6 hidden grid-cols-4 gap-4 lg:grid">
            <div className="aspect-[16/10] overflow-hidden rounded-xl border border-black/10">
              <img
                src="/blog/ai-software-development-growing-businesses.webp"
                alt="B2B web software engineering"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[16/10] overflow-hidden rounded-xl border border-black/10">
              <img
                src="/blog/ai-filmmaking-commercials-indian-brands.webp"
                alt="D2C commercial film production"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[16/10] overflow-hidden rounded-xl border border-black/10">
              <img
                src="/blog/ai-led-digital-performance-marketing-india.webp"
                alt="Performance marketing landing funnel"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[16/10] overflow-hidden rounded-xl border border-black/10">
              <img
                src="/blog/ai-research-market-intelligence-business-automation.webp"
                alt="Business intelligence and automation"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Centerpiece Interactive D2C & B2B Website Architecture Panel */}
          <div className="anim-center-card rounded-2xl border border-black/10 bg-[#f4f8fb] p-4 shadow-sm sm:rounded-3xl sm:p-7 lg:p-12">
            <div className="flex flex-col justify-between gap-4 border-b border-black/10 pb-5 sm:gap-6 sm:pb-6 lg:flex-row lg:items-end lg:pb-8">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0b6fa4]">
                  Digital Engineering &amp; Conversion
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-semibold leading-tight tracking-tight text-[#030507] sm:mt-2 sm:text-4xl lg:text-5xl">
                  Websites for D2C &amp; B2B
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#4b5563] sm:mt-3 sm:text-sm lg:text-base">
                  Responsive storefronts, product launch films, interactive conversion
                  tools, and custom B2B operating platforms built for speed and
                  measurable pipeline.
                </p>
              </div>

              {/* App Segmented D2C vs B2B Selector */}
              <div
                role="tablist"
                aria-label="Select website track"
                className="grid grid-cols-2 gap-1.5 rounded-full border border-black/10 bg-white p-1 sm:inline-flex"
              >
                {WEB_SHOWCASE_TRACKS.map((track) => {
                  const isActive = track.id === activeTrackId;
                  return (
                    <button
                      key={track.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveTrackId(track.id as "d2c" | "b2b")}
                      className={`app-tap min-h-[44px] rounded-full px-3 text-xs font-semibold transition sm:px-5 sm:text-sm ${
                        isActive
                          ? "bg-[#030507] text-white shadow-sm"
                          : "bg-transparent text-[#030507] hover:bg-black/5"
                      }`}
                    >
                      {track.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 items-center gap-6 md:grid-cols-[1.02fr_0.98fr] md:gap-8 lg:mt-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
              <div>
                <h3 className="font-display text-lg font-semibold leading-snug text-[#030507] sm:text-2xl lg:text-3xl">
                  {activeTrack.headline}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4b5563] sm:mt-3 sm:text-sm lg:text-base">
                  {activeTrack.description}
                </p>

                <ul className="mt-4 space-y-2 sm:mt-6 sm:space-y-3">
                  {activeTrack.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs font-medium text-[#030507] sm:text-sm lg:text-base"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0b6fa4] sm:h-5 sm:w-5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
                  <button
                    type="button"
                    data-text={`Plan ${activeTrack.id.toUpperCase()} Website`}
                    onClick={() => onBookClick(activeTrack.interest)}
                    className="btn-slide btn-slide-cyan app-tap min-h-[46px] flex-1 px-5 text-xs sm:flex-none sm:px-7 sm:text-sm"
                  >
                    <span className="btn-slide-label">
                      Plan {activeTrack.id.toUpperCase()} Website
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onPlayMedia({
                        kind: "mp4",
                        src: activeTrack.videoSrc,
                        title: activeTrack.videoLabel,
                        subtitle: activeTrack.label,
                      })
                    }
                    className="app-tap inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-4 text-xs font-semibold text-[#030507] transition hover:border-black sm:flex-none sm:px-6 sm:text-sm"
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    Watch Reel
                  </button>
                </div>
              </div>

              {/* Embedded Looping Commercial Film Frame */}
              <Tilt3DCard
                lightMode
                className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-black/10 bg-[#030507] shadow-xl"
              >
                <button
                  type="button"
                  onClick={() =>
                    onPlayMedia({
                      kind: "mp4",
                      src: activeTrack.videoSrc,
                      title: activeTrack.videoLabel,
                      subtitle: activeTrack.label,
                    })
                  }
                  aria-label={`Expand ${activeTrack.videoLabel} reel`}
                  className="app-tap relative block h-full w-full text-left"
                >
                  <AutoPlayVideo
                    key={activeTrack.videoSrc}
                    src={activeTrack.videoSrc}
                    preload="auto"
                    ariaLabel={activeTrack.videoLabel}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#030507]/80 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md sm:px-3.5 sm:text-xs">
                    <Play className="h-3 w-3 fill-current text-[#67c7f2]" aria-hidden="true" />
                    {activeTrack.videoLabel}
                  </div>
                </button>
              </Tilt3DCard>
            </div>
          </div>

          {/* Interactive Commercial Motion Clips Rail on Mobile & Tablet, 3-col Grid on Desktop */}
          <div className="anim-row-2 -mx-4 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 no-scrollbar sm:-mx-6 sm:px-6 lg:mx-0 lg:mt-6 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:px-0">
            {[
              {
                src: "/sociium-3d-commercial-visuals.mp4",
                label: "3D Product Visuals",
                subtitle: "Commercial product launches",
              },
              {
                src: "/sociium-whiskey-sour.mp4",
                label: "D2C Retail Storytelling",
                subtitle: "Storefront motion creative",
              },
              {
                src: "/sociium-reel-futuristic-intelligence.mp4",
                label: "B2B AI & VORTIQ Motion",
                subtitle: "Enterprise SaaS visuals",
              },
            ].map((vid) => (
              <div
                key={vid.src}
                className="web-clip-drift w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-auto"
              >
                <Tilt3DCard
                  lightMode
                  className="web-clip-anim w-full overflow-hidden rounded-xl border border-black/10 bg-[#030507]"
                >
                  <button
                    type="button"
                    onClick={() =>
                      onPlayMedia({
                        kind: "mp4",
                        src: vid.src,
                        title: vid.label,
                        subtitle: vid.subtitle,
                      })
                    }
                    aria-label={`Play ${vid.label} commercial clip`}
                    className="app-tap relative block aspect-video w-full text-left"
                  >
                    <AutoPlayVideo
                      src={vid.src}
                      preload="auto"
                      ariaLabel={vid.label}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030507]/75 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-2.5 left-3 z-10 inline-flex items-center gap-1.5 rounded-md bg-[#030507]/80 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      <Play className="h-3 w-3 fill-current text-[#67c7f2]" aria-hidden="true" />
                      {vid.label}
                    </span>
                  </button>
                </Tilt3DCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Radial Expanding Transition CTA */}
      <section
        ref={largeAnimRef}
        className="relative flex min-h-[260px] items-center justify-center overflow-hidden bg-[#030507] py-12 text-center sm:min-h-[380px] sm:py-16 lg:min-h-[520px] lg:py-24"
      >
        <div
          aria-hidden="true"
          className="large-anim-circle pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#0b6fa4]/35 via-[#149bdd]/20 to-transparent blur-2xl sm:h-[760px] sm:w-[760px] lg:h-[960px] lg:w-[960px]"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-8">
          <div className="space-y-1 font-display text-3xl font-semibold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-7xl lg:leading-[1.02]">
            <div className="large-anim-line">Take it from here</div>
            <div className="large-anim-line">Start building with</div>
            <div className="large-anim-line text-gradient-cyan">SOCIIUM</div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-4 sm:mt-10">
            <button
              type="button"
              data-text="Start a Project"
              onClick={() => onBookClick("Website for D2C Brand")}
              className="btn-slide btn-slide-white app-tap min-h-[46px] px-7 text-sm sm:min-h-[50px] sm:px-8 sm:text-base"
            >
              <span className="btn-slide-label">Start a Project</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Two-Column FAQ Accordion */}
      <section className="border-t border-white/10 bg-[#030507] py-12 sm:py-16 lg:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Frequently asked questions
            </h2>
            <p className="mt-2.5 text-sm text-[#b0bac5] sm:mt-3 sm:text-base">
              Clear answers about Clinical Coffee, Business Couch Show, doctor reel
              shoots, branding, and D2C/B2B websites.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2 lg:mt-12 lg:gap-4">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-xl border border-white/10 bg-[#16181c]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="app-tap flex min-h-[54px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-white/[0.04] sm:min-h-[60px] sm:px-5 sm:py-4"
                  >
                    <span className="font-display text-xs font-semibold text-white sm:text-sm lg:text-base">
                      {faq.question}
                    </span>
                    <Plus
                      className={`h-4 w-4 shrink-0 text-[#67c7f2] transition-transform duration-300 sm:h-5 sm:w-5 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div className={`faq-panel ${isOpen ? "is-open" : ""}`}>
                    <div className="faq-panel-inner">
                      <p className="px-4 pb-4 text-xs leading-relaxed text-[#b0bac5] sm:px-5 sm:pb-5 sm:text-sm lg:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
