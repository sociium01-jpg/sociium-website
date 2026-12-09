import { useEffect, useRef, useState } from "react";
import Swiper from "swiper";
import { Navigation, Scrollbar } from "swiper/modules";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUp, ChevronDown, Play, Quote } from "lucide-react";
import {
  DOCTOR_BRANDING_SERVICES,
  SPOTLIGHT_SLIDES,
  WORKFLOW_STEPS,
  type ServiceInterest,
} from "../data/sociiumData";
import { Tilt3DCard } from "./Tilt3DCard";
import type { LightboxMedia } from "./VideoLightboxModal";
import { bindParallaxCardDrift, observeRevealGroup } from "../utils/revealOnView";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface DoctorBrandingSectionProps {
  onBookClick: (interest: ServiceInterest) => void;
  onPlayMedia: (media: LightboxMedia) => void;
}

export function DoctorBrandingSection({
  onBookClick,
  onPlayMedia,
}: DoctorBrandingSectionProps) {
  const regularCards = DOCTOR_BRANDING_SERVICES.filter((c) => !c.isWide);
  const wideCard = DOCTOR_BRANDING_SERVICES.find((c) => c.isWide);
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  const brandingRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const scrollbarRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const cleanReveal = observeRevealGroup(brandingRef.current, ".branding-card-anim", {
      y: 46,
      scale: 0.94,
      stagger: 0.12,
    });
    const cleanDrift = bindParallaxCardDrift(brandingRef.current, ".branding-drift-wrap");
    return () => {
      cleanReveal();
      cleanDrift();
    };
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.to(".wide-parallax-mid", {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: ".wide-parallax-anchor",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: brandingRef }
  );

  useEffect(() => {
    if (!spotlightRef.current) return;
    const swiper = new Swiper(spotlightRef.current, {
      modules: [Navigation, Scrollbar],
      slidesPerView: 1,
      speed: 650,
      navigation: {
        prevEl: prevRef.current,
        nextEl: nextRef.current,
      },
      scrollbar: {
        el: scrollbarRef.current,
        draggable: true,
      },
    });
    return () => {
      swiper.destroy(true, true);
    };
  }, []);

  return (
    <>
      {/* 1. Social Media & Branding for Doctors */}
      <section
        id="doctor-branding"
        ref={brandingRef}
        className="border-t border-white/10 bg-[#030507] py-12 sm:py-16 lg:py-28"
      >
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#67c7f2]">
              Social Media &amp; Branding for Doctors
            </span>
            <h2 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight text-white sm:mt-3 sm:text-4xl lg:text-5xl">
              More than reels: a complete medical authority system
            </h2>
            <p className="mt-2.5 text-sm text-[#b0bac5] sm:mt-4 sm:text-base lg:text-lg">
              We empower doctors, clinics, and hospital leaders to educate patients,
              build lasting credibility, and own their digital presence.
            </p>
          </div>

          {/* Horizontal Snap Deck on Mobile, 2-col on Tablet, 3-col Interactive 3D Grid on Desktop */}
          <div className="-mx-4 mt-8 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 no-scrollbar md:mx-0 md:mt-10 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:mt-14 lg:grid-cols-3">
            {regularCards.map((card) => (
              <div
                key={card.id}
                className="branding-drift-wrap flex w-[82%] shrink-0 snap-start md:w-auto"
              >
                <Tilt3DCard className="branding-card-anim flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#16181c] p-4 hover:border-[#67c7f2]/55 sm:p-5 md:p-6">
                  <article className="flex h-full flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#67c7f2] sm:text-xs">
                        {card.eyebrow}
                      </span>
                      <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-white sm:mt-2 sm:text-xl lg:text-2xl">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#b0bac5] sm:mt-3 sm:text-sm">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 md:mt-6">
                      <img
                        src={card.image}
                        alt={card.imageAlt}
                        width={1200}
                        height={750}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>
                  </article>
                </Tilt3DCard>
              </div>
            ))}
          </div>

          {/* Wide Anchor Card with Liquid Glass Glow & Scroll Parallax Strip */}
          {wideCard && (
            <Tilt3DCard
              maxTiltDeg={2.2}
              className="wide-parallax-anchor liquid-glass mt-4 grid grid-cols-1 items-center gap-5 overflow-hidden rounded-2xl border border-white/15 p-4 sm:p-6 md:mt-6 md:grid-cols-[0.95fr_1.05fr] lg:grid-cols-[0.9fr_1.1fr] lg:gap-6 lg:p-8"
            >
              <div className="flex flex-col items-start gap-3 sm:gap-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#67c7f2] sm:text-xs">
                  {wideCard.eyebrow}
                </span>
                <h3 className="font-display text-xl font-semibold text-white sm:text-2xl lg:text-3xl">
                  {wideCard.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#c6d0db] sm:text-sm lg:text-base">
                  {wideCard.description}
                </p>
                <button
                  type="button"
                  data-text={wideCard.ctaLabel ?? "Book Session"}
                  onClick={() =>
                    onBookClick(
                      wideCard.interest ?? "Social Media & Branding for Doctors"
                    )
                  }
                  className="btn-slide btn-slide-cyan app-tap mt-1 min-h-[46px] px-6 text-xs sm:text-sm"
                >
                  <span className="btn-slide-label">
                    {wideCard.ctaLabel ?? "Book Session"}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
                <div className="aspect-[4/5] overflow-hidden rounded-xl border border-white/15">
                  <img
                    src="/clinical-coffee-studio.jpg"
                    alt="Clinical Coffee studio recording"
                    loading="lazy"
                    width={900}
                    height={1125}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="wide-parallax-mid aspect-[4/5] overflow-hidden rounded-xl border border-white/15">
                  <img
                    src="/founder-aravind-menon.jpg"
                    alt="Studio direction session"
                    loading="lazy"
                    width={900}
                    height={1125}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="aspect-[4/5] overflow-hidden rounded-xl border border-white/15">
                  <img
                    src="/business-couch-suit.jpg"
                    alt="Multi-camera podcast studio"
                    loading="lazy"
                    width={900}
                    height={1125}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </Tilt3DCard>
          )}
        </div>
      </section>

      {/* 2. How It Works (Interactive Compact Stepper on Mobile/Tablet + Full Timeline on Desktop) */}
      <section className="border-t border-white/10 bg-[#030507] py-12 sm:py-16 lg:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#67c7f2]">
              Doctor &amp; Podcast Workflow
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-white sm:mt-2 sm:text-4xl lg:text-5xl">
              How it works
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-[0.95fr_1.05fr] md:items-start md:gap-10 lg:mt-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div className="divide-y divide-white/15 border-y border-white/15">
              {WORKFLOW_STEPS.map((item, idx) => {
                const isActive = activeStepIdx === idx;
                return (
                  <div key={item.step} className="py-2 lg:py-5">
                    <button
                      type="button"
                      aria-expanded={isActive}
                      onClick={() => setActiveStepIdx(idx)}
                      className="app-tap flex min-h-[48px] w-full items-center justify-between gap-3 py-1.5 text-left"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`font-display text-xs font-bold tracking-widest ${
                            isActive ? "text-[#67c7f2]" : "text-white/50 lg:text-[#67c7f2]"
                          }`}
                        >
                          {item.step}
                        </span>
                        <span className="font-display text-base font-semibold text-white sm:text-lg">
                          {item.title}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#67c7f2] transition-transform duration-300 lg:hidden ${
                          isActive ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      className={`faq-panel lg:!grid-rows-[1fr] ${
                        isActive ? "is-open" : ""
                      }`}
                    >
                      <div className="faq-panel-inner">
                        <p className="pt-1 pb-2 text-xs leading-relaxed text-[#b0bac5] sm:text-sm lg:pt-1.5 lg:pb-0 lg:text-base">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0b0f14] lg:sticky lg:top-24 lg:min-h-[430px]">
              <video
                src="/vaidyaq-overview.mp4"
                poster="/clinical-coffee-studio.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="SOCIIUM connected healthcare media and compliance workflow"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030507]/70 via-transparent to-transparent"
              />
              <button
                type="button"
                aria-label="Watch full workflow overview video"
                onClick={() =>
                  onPlayMedia({
                    kind: "mp4",
                    src: "/vaidyaq-overview.mp4",
                    title: "SOCIIUM Healthcare Media & Compliance Ecosystem",
                    subtitle: "Studio workflows plus VaidyaQ readiness",
                  })
                }
                className="app-tap absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#030507]/85 text-white backdrop-blur-md transition hover:border-[#67c7f2] hover:bg-white hover:text-[#030507] sm:bottom-5 sm:left-5 sm:h-14 sm:w-14"
              >
                <Play className="ml-0.5 h-5 w-5 fill-current sm:h-6 sm:w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-Viewport Editorial Impact & Founder Spotlight */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#030507]">
        <div ref={spotlightRef} className="swiper">
          <div className="swiper-wrapper">
            {SPOTLIGHT_SLIDES.map((slide) => (
              <div key={slide.id} className="swiper-slide">
                <div className="relative flex min-h-[360px] items-center py-12 pb-16 sm:min-h-[440px] sm:py-16 lg:min-h-[620px] lg:py-20">
                  <img
                    src={slide.bgImage}
                    alt={slide.name}
                    width={1800}
                    height={1154}
                    className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-[#030507] via-[#030507]/85 to-[#030507]/45"
                  />

                  <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
                    <div className="max-w-2xl">
                      <Quote
                        className="h-7 w-7 text-[#67c7f2] sm:h-9 sm:w-9"
                        aria-hidden="true"
                      />
                      <span className="mt-3 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#67c7f2] sm:mt-4 sm:text-xs">
                        {slide.tag}
                      </span>
                      <h2 className="mt-2 font-display text-xl font-semibold leading-snug text-white sm:mt-3 sm:text-3xl lg:text-4xl">
                        {slide.headline}
                      </h2>
                      <p className="mt-3 text-xs leading-relaxed text-[#c6d0db] sm:mt-4 sm:text-sm lg:text-base">
                        {slide.body}
                      </p>

                      <div className="mt-6 flex items-center gap-3.5 sm:mt-8 sm:gap-4">
                        <img
                          src={slide.avatar}
                          alt={slide.name}
                          width={64}
                          height={64}
                          className="h-12 w-12 rounded-full border border-white/25 object-cover sm:h-14 sm:w-14"
                        />
                        <div>
                          <p className="font-display text-sm font-semibold text-white sm:text-base">
                            {slide.name}
                          </p>
                          <p className="text-xs text-[#b0bac5] sm:text-sm">{slide.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Positioned bottom-right on phone/tablet so text stays unobstructed, vertically centered on desktop */}
          <div className="pointer-events-none absolute bottom-4 right-4 z-20 flex flex-row items-center gap-2 sm:inset-y-0 sm:bottom-auto sm:right-8 sm:flex-col sm:justify-center sm:gap-4 lg:right-10">
            <div
              ref={scrollbarRef}
              className="hidden h-44 w-[2px] rounded-full bg-white/20 sm:block"
            />
            <div className="pointer-events-auto flex flex-row gap-2 sm:flex-col">
              <button
                ref={prevRef}
                type="button"
                aria-label="Previous spotlight"
                className="app-tap flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#16181c]/90 text-white backdrop-blur-md transition hover:bg-white hover:text-[#030507]"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                ref={nextRef}
                type="button"
                aria-label="Next spotlight"
                className="app-tap flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#16181c]/90 text-white backdrop-blur-md transition hover:bg-white hover:text-[#030507]"
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
