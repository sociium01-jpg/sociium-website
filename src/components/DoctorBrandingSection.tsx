import { useEffect, useRef } from "react";
import Swiper from "swiper";
import { Navigation, Scrollbar } from "swiper/modules";
import { ArrowDown, ArrowUp, Play, Quote } from "lucide-react";
import {
  DOCTOR_BRANDING_SERVICES,
  SPOTLIGHT_SLIDES,
  WORKFLOW_STEPS,
  type ServiceInterest,
} from "../data/sociiumData";
import type { LightboxMedia } from "./VideoLightboxModal";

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

  const spotlightRef = useRef<HTMLDivElement>(null);
  const scrollbarRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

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
      {/* 1. Social Media & Branding for Doctors (Poddster .grid-large 2x3 + 1 wide asymmetric showcase) */}
      <section
        id="doctor-branding"
        className="border-t border-white/10 bg-[#030507] py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#67c7f2]">
              Social Media &amp; Branding for Doctors
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              More than reels: a complete medical authority system
            </h2>
            <p className="mt-4 text-base text-[#b0bac5] sm:text-lg">
              We empower doctors, clinics, and hospital leaders to educate patients,
              build lasting credibility, and own their digital presence.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {regularCards.map((card) => (
              <article
                key={card.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#16181c] p-6 transition duration-300 hover:border-[#67c7f2]/45"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#67c7f2]">
                    {card.eyebrow}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-white">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#b0bac5]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    loading="lazy"
                    width={1200}
                    height={750}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
              </article>
            ))}

            {/* Wide Bottom Anchor Card spanning full grid width (matches Poddster .three-col-grid__item.x-large) */}
            {wideCard && (
              <article className="grid grid-cols-1 items-center gap-6 overflow-hidden rounded-2xl border border-white/15 bg-[#16181c] p-6 md:col-span-2 lg:col-span-3 lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
                <div className="flex flex-col items-start gap-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#67c7f2]">
                    {wideCard.eyebrow}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                    {wideCard.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#b0bac5] sm:text-base">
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
                    className="btn-slide btn-slide-cyan mt-2 min-h-[46px] px-6 text-sm"
                  >
                    <span className="btn-slide-label">
                      {wideCard.ctaLabel ?? "Book Session"}
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="aspect-[4/5] overflow-hidden rounded-xl border border-white/10">
                    <img
                      src="/clinical-coffee-studio.jpg"
                      alt="Clinical Coffee studio recording"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="hidden aspect-[4/5] overflow-hidden rounded-xl border border-white/10 sm:block">
                    <img
                      src="/founder-aravind-menon.jpg"
                      alt="Studio direction session"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="hidden aspect-[4/5] overflow-hidden rounded-xl border border-white/10 sm:block">
                    <img
                      src="/business-couch-suit.jpg"
                      alt="Multi-camera podcast studio"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* 2. How It Works (Poddster .explain split sticky video + 4-step workflow) */}
      <section className="border-t border-white/10 bg-[#030507] py-20 sm:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#67c7f2]">
              Doctor &amp; Podcast Workflow
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              How it works
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14">
            <div className="divide-y divide-white/15 border-y border-white/15">
              {WORKFLOW_STEPS.map((item) => (
                <div key={item.step} className="py-6">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-xs font-bold tracking-widest text-[#67c7f2]">
                      {item.step}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#b0bac5] sm:text-base">
                    {item.description}
                  </p>
                </div>
              ))}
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
                className="absolute bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-[#030507]/85 text-white backdrop-blur-md transition hover:border-[#67c7f2] hover:bg-white hover:text-[#030507]"
              >
                <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-Viewport Editorial Impact & Founder Spotlight (Poddster .testimonials-section structure with verified proof) */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#030507]">
        <div ref={spotlightRef} className="swiper">
          <div className="swiper-wrapper">
            {SPOTLIGHT_SLIDES.map((slide) => (
              <div key={slide.id} className="swiper-slide">
                <div className="relative flex min-h-[540px] items-center py-20 lg:min-h-[620px]">
                  <img
                    src={slide.bgImage}
                    alt={slide.name}
                    width={1800}
                    height={1154}
                    className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-[#030507] via-[#030507]/85 to-[#030507]/40"
                  />

                  <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 sm:px-8">
                    <div className="max-w-2xl">
                      <Quote
                        className="h-9 w-9 text-[#67c7f2]"
                        aria-hidden="true"
                      />
                      <span className="mt-4 block text-xs font-semibold uppercase tracking-[0.14em] text-[#67c7f2]">
                        {slide.tag}
                      </span>
                      <h2 className="mt-3 font-display text-2xl font-semibold leading-snug text-white sm:text-4xl">
                        {slide.headline}
                      </h2>
                      <p className="mt-4 text-base leading-relaxed text-[#c6d0db]">
                        {slide.body}
                      </p>

                      <div className="mt-8 flex items-center gap-4">
                        <img
                          src={slide.avatar}
                          alt={slide.name}
                          width={64}
                          height={64}
                          className="h-14 w-14 rounded-full border border-white/25 object-cover"
                        />
                        <div>
                          <p className="font-display text-base font-semibold text-white">
                            {slide.name}
                          </p>
                          <p className="text-sm text-[#b0bac5]">{slide.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Vertical Navigation matching Poddster .testimonials__nav */}
          <div className="pointer-events-none absolute inset-y-0 right-5 z-20 flex flex-col items-center justify-center gap-4 sm:right-10">
            <div
              ref={scrollbarRef}
              className="hidden h-44 w-[2px] rounded-full bg-white/20 sm:block"
            />
            <div className="pointer-events-auto flex flex-row gap-2 sm:flex-col">
              <button
                ref={prevRef}
                type="button"
                aria-label="Previous spotlight"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#16181c]/90 text-white backdrop-blur-md transition hover:bg-white hover:text-[#030507]"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                ref={nextRef}
                type="button"
                aria-label="Next spotlight"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#16181c]/90 text-white backdrop-blur-md transition hover:bg-white hover:text-[#030507]"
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
