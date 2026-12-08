import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check, Play, Plus } from "lucide-react";
import {
  FAQ_ITEMS,
  WEB_SHOWCASE_TRACKS,
  type ServiceInterest,
} from "../data/sociiumData";
import type { LightboxMedia } from "./VideoLightboxModal";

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
          scale: 0.88,
          opacity: 0.75,
          scrollTrigger: {
            trigger: animGridRef.current,
            start: "top 75%",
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
        className="overflow-hidden bg-white py-20 text-[#030507] sm:py-28"
      >
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          {/* Top Scroll Collage Strips (inspired by Poddster .anim-grid-section) */}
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
          <div className="anim-center-card rounded-3xl border border-black/10 bg-[#f4f8fb] p-6 shadow-sm sm:p-10 lg:p-12">
            <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0b6fa4]">
                  Digital Engineering &amp; Conversion
                </span>
                <h2 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight text-[#030507] sm:text-5xl">
                  Websites for D2C &amp; B2B
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#4b5563]">
                  Responsive storefronts, product launch films, interactive conversion
                  tools, and custom B2B operating platforms built for speed and
                  measurable pipeline.
                </p>
              </div>

              {/* D2C vs B2B Interactive Selector */}
              <div
                role="tablist"
                aria-label="Select website track"
                className="flex flex-wrap gap-2"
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
                      className={`min-h-[44px] rounded-full border px-5 text-sm font-semibold transition ${
                        isActive
                          ? "border-[#030507] bg-[#030507] text-white"
                          : "border-black/15 bg-white text-[#030507] hover:border-black/40"
                      }`}
                    >
                      {track.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
              <div>
                <h3 className="font-display text-2xl font-semibold leading-snug text-[#030507] sm:text-3xl">
                  {activeTrack.headline}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#4b5563]">
                  {activeTrack.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {activeTrack.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#030507] sm:text-base"
                    >
                      <Check
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#0b6fa4]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    data-text={`Plan ${activeTrack.id.toUpperCase()} Website`}
                    onClick={() => onBookClick(activeTrack.interest)}
                    className="btn-slide btn-slide-cyan min-h-[48px] px-7 text-sm"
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
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-black/15 bg-white px-6 text-sm font-semibold text-[#030507] transition hover:border-black"
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    Watch Commercial Reel
                  </button>
                </div>
              </div>

              {/* Embedded Looping Commercial Film Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-black/10 bg-[#030507] shadow-xl">
                <video
                  key={activeTrack.videoSrc}
                  src={activeTrack.videoSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={activeTrack.videoLabel}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#030507]/80 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                  {activeTrack.videoLabel}
                </div>
              </div>
            </div>
          </div>

          <div className="anim-row-2 mt-6 hidden grid-cols-3 gap-4 lg:grid">
            {[
              {
                src: "/sociium-3d-commercial-visuals.mp4",
                label: "3D Product Visuals",
              },
              {
                src: "/sociium-whiskey-sour.mp4",
                label: "D2C Retail Storytelling",
              },
              {
                src: "/sociium-reel-futuristic-intelligence.mp4",
                label: "B2B AI & VORTIQ Motion",
              },
            ].map((vid) => (
              <div
                key={vid.src}
                className="relative aspect-video overflow-hidden rounded-xl border border-black/10 bg-[#030507]"
              >
                <video
                  src={vid.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={vid.label}
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-2.5 left-3 rounded-md bg-[#030507]/75 px-2.5 py-1 text-xs font-medium text-white">
                  {vid.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Radial Expanding Transition CTA (Poddster .large-anim translated to SOCIIUM Cyan) */}
      <section
        ref={largeAnimRef}
        className="relative flex min-h-[420px] items-center justify-center overflow-hidden bg-[#030507] py-24 text-center sm:min-h-[520px]"
      >
        <div
          aria-hidden="true"
          className="large-anim-circle pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#0b6fa4]/35 via-[#149bdd]/20 to-transparent blur-2xl sm:h-[960px] sm:w-[960px]"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
          <div className="space-y-1 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            <div className="large-anim-line">Take it from here</div>
            <div className="large-anim-line">Start building with</div>
            <div className="large-anim-line text-gradient-cyan">SOCIIUM</div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              data-text="Start a Project"
              onClick={() => onBookClick("Website for D2C Brand")}
              className="btn-slide btn-slide-white min-h-[50px] px-8 text-base"
            >
              <span className="btn-slide-label">Start a Project</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Two-Column FAQ Accordion (Poddster .faq-section adapted for SOCIIUM) */}
      <section className="border-t border-white/10 bg-[#030507] py-20 sm:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-base text-[#b0bac5]">
              Clear answers about Clinical Coffee, Business Couch Show, doctor reel
              shoots, branding, and D2C/B2B websites.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-2">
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
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-white/[0.04]"
                  >
                    <span className="font-display text-sm font-semibold text-white sm:text-base">
                      {faq.question}
                    </span>
                    <Plus
                      className={`h-5 w-5 shrink-0 text-[#67c7f2] transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div className={`faq-panel ${isOpen ? "is-open" : ""}`}>
                    <div className="faq-panel-inner">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-[#b0bac5] sm:text-base">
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
