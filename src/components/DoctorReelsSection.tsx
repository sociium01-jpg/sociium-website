import { useEffect, useMemo, useRef, useState } from "react";
import Swiper from "swiper";
import { Autoplay, FreeMode } from "swiper/modules";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight, Check, Play } from "lucide-react";
import {
  DOCTOR_SHORTS,
  type DoctorShort,
  type ServiceInterest,
} from "../data/sociiumData";
import { AutoPlayVideo } from "./AutoPlayVideo";
import { Tilt3DCard } from "./Tilt3DCard";
import { YouTubeEmbedFrame } from "./YouTubeEmbedFrame";
import { YouTubeThumbnail } from "./YouTubeThumbnail";
import type { LightboxMedia } from "./VideoLightboxModal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ReelFilter =
  | "All Reels"
  | "Clinical Coffee"
  | "Business Couch Show"
  | "Pediatrics"
  | "Aesthetics & Dental";

const REEL_FILTERS: ReelFilter[] = [
  "All Reels",
  "Clinical Coffee",
  "Business Couch Show",
  "Pediatrics",
  "Aesthetics & Dental",
];

function getReelMatches(short: DoctorShort, filter: ReelFilter): boolean {
  if (filter === "All Reels") return true;
  if (filter === "Clinical Coffee") return short.show === "Clinical Coffee";
  if (filter === "Business Couch Show") return short.show === "Business Couch Show";
  if (filter === "Pediatrics") {
    return short.speaker.includes("VSV") || short.speaker.includes("Shiva");
  }
  return short.show === "Clinical Coffee" && !short.speaker.includes("VSV") && !short.speaker.includes("Shiva");
}

interface DoctorReelsSectionProps {
  shorts?: DoctorShort[];
  onPlayMedia: (media: LightboxMedia) => void;
  onBookClick: (interest: ServiceInterest) => void;
}

export function DoctorReelsSection({
  shorts = DOCTOR_SHORTS,
  onPlayMedia,
  onBookClick,
}: DoctorReelsSectionProps) {
  const [activeInlineShortId, setActiveInlineShortId] = useState<string | null>(
    null
  );
  const [reelFilter, setReelFilter] = useState<ReelFilter>("All Reels");
  const sectionRef = useRef<HTMLElement>(null);
  const batchPreviewRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<HTMLDivElement>(null);
  const swiperInstance = useRef<Swiper | null>(null);
  const stepResumeTimer = useRef<number | null>(null);

  const filteredShorts = useMemo(
    () => shorts.filter((short) => getReelMatches(short, reelFilter)),
    [shorts, reelFilter]
  );

  // Duplicate filtered lists cleanly when small so loop marquee runs end-to-end continuously
  const carouselShorts = useMemo(() => {
    if (filteredShorts.length === 0) return [];
    const base = [...filteredShorts];
    while (base.length < 8) {
      base.push(...filteredShorts);
    }
    return base.map((short, idx) => ({ short, loopKey: `${short.id}-${idx}` }));
  }, [filteredShorts]);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        if (!batchPreviewRef.current) return;
        gsap.fromTo(
          batchPreviewRef.current,
          { yPercent: 6 },
          {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: batchPreviewRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    if (!swiperRef.current) return;
    swiperInstance.current?.destroy(true, true);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    swiperInstance.current = new Swiper(swiperRef.current, {
      modules: [Autoplay, FreeMode],
      loop: true,
      speed: 6500,
      freeMode: {
        enabled: true,
        momentum: false,
      },
      autoplay: reducedMotion
        ? false
        : {
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          },
      slidesPerView: 1.55,
      spaceBetween: 14,
      breakpoints: {
        480: { slidesPerView: 2.35, spaceBetween: 16 },
        768: { slidesPerView: 3.35, spaceBetween: 20 },
        1024: { slidesPerView: 4.35, spaceBetween: 24 },
        1440: { slidesPerView: 5.15, spaceBetween: 24 },
      },
    });
    return () => {
      if (stepResumeTimer.current !== null) {
        window.clearTimeout(stepResumeTimer.current);
      }
      swiperInstance.current?.destroy(true, true);
    };
  }, [carouselShorts]);

  const stepReelMarquee = (direction: -1 | 1) => {
    const sw = swiperInstance.current;
    if (!sw) return;
    sw.autoplay?.stop();
    if (direction > 0) {
      sw.slideNext(420);
    } else {
      sw.slidePrev(420);
    }
    if (stepResumeTimer.current !== null) {
      window.clearTimeout(stepResumeTimer.current);
    }
    if (
      !activeInlineShortId &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      stepResumeTimer.current = window.setTimeout(() => {
        if (!sw.destroyed) {
          sw.autoplay?.start();
        }
      }, 460);
    }
  };

  // Pause scrolling smoothly whenever user plays a reel inline
  useEffect(() => {
    const sw = swiperInstance.current;
    if (!sw?.autoplay) return;
    if (activeInlineShortId) {
      sw.autoplay.stop();
    } else if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      sw.autoplay.start();
    }
  }, [activeInlineShortId]);

  return (
    <section
      id="doctor-reels"
      ref={sectionRef}
      className="overflow-hidden border-t border-white/10 bg-[#030507] py-12 sm:py-16 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Header matching Poddster .shorts__title */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-end lg:pt-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#67c7f2]">
              Reel Shoots · Clinical Coffee &amp; Business Couch Show
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-white sm:mt-2 sm:text-3xl lg:text-4xl">
              Shorts &amp; Reels that viewers actually watch
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#b0bac5] sm:mt-3 sm:text-sm lg:text-base">
              Real vertical YouTube Shorts filmed with specialists on{" "}
              <strong className="text-white">Clinical Coffee</strong> and founders on{" "}
              <strong className="text-white">Business Couch Show</strong>. Tap any reel to play in 4K.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-end">
            <button
              type="button"
              onClick={() => stepReelMarquee(-1)}
              aria-label="Previous doctor reel"
              className="app-tap flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white hover:text-[#030507]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => stepReelMarquee(1)}
              aria-label="Next doctor reel"
              className="app-tap flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white hover:text-[#030507]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Channel & Specialty Quick Filter App Chips */}
        <div
          role="tablist"
          aria-label="Filter reels by show or specialty"
          className="-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:px-0"
        >
          {REEL_FILTERS.map((filter) => {
            const active = reelFilter === filter;
            return (
              <button
                key={filter}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setReelFilter(filter);
                  setActiveInlineShortId(null);
                }}
                className={`app-tap min-h-[44px] shrink-0 rounded-full border px-4 text-xs font-medium transition sm:text-sm ${
                  active
                    ? "border-white bg-white font-semibold text-[#030507]"
                    : "border-white/15 bg-[#0b0f14] text-[#b0bac5] hover:border-[#67c7f2]/50 hover:text-white"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Viewport End-to-End 9:16 Vertical Shorts Marquee */}
      <div className="mt-5 w-full overflow-hidden sm:mt-8">
        <div ref={swiperRef} className="swiper marquee-swiper px-4 sm:px-6">
          <div className="swiper-wrapper">
            {carouselShorts.map(({ short, loopKey }) => {
              const isPlayingInline = activeInlineShortId === loopKey;
              return (
                <div key={loopKey} className="swiper-slide">
                  <div className="reel-card-anim flex flex-col gap-2.5 sm:gap-3.5">
                    <Tilt3DCard
                      disabled={isPlayingInline}
                      className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0b0f14] hover:border-[#67c7f2]/55"
                    >
                      {isPlayingInline ? (
                        <YouTubeEmbedFrame
                          youtubeId={short.youtubeId}
                          title={short.topic}
                          poster={short.thumbnail}
                          onClose={() => setActiveInlineShortId(null)}
                          closeLabel={`Close ${short.speaker} reel player`}
                          compact
                        />
                      ) : (
                        <>
                          <YouTubeThumbnail
                            youtubeId={short.youtubeId}
                            initialSrc={short.thumbnail}
                            alt={`${short.speaker}: ${short.topic}`}
                            width={480}
                            height={854}
                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030507]/90 via-black/20 to-black/20"
                          />
                          <button
                            type="button"
                            aria-label={`Play reel: ${short.topic}`}
                            onClick={() => setActiveInlineShortId(loopKey)}
                            className="app-tap absolute inset-0 flex flex-col items-center justify-center p-4 text-center"
                          >
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#030507] shadow-lg transition duration-300 group-hover:scale-110 group-hover:bg-[#67c7f2] sm:h-14 sm:w-14">
                              <Play
                                className="ml-0.5 h-5 w-5 fill-current sm:h-6 sm:w-6"
                                aria-hidden="true"
                              />
                            </span>
                          </button>

                          <div className="pointer-events-none absolute bottom-2.5 left-2.5 right-2.5 z-10 flex items-end justify-between gap-2 sm:bottom-3 sm:left-3 sm:right-3">
                            <p className="line-clamp-2 pb-1 text-left text-[11px] font-medium leading-snug text-white sm:text-xs">
                              {short.topic}
                            </p>
                            <button
                              type="button"
                              aria-label={`Expand ${short.speaker} reel`}
                              onClick={(e) => {
                                e.stopPropagation();
                                onPlayMedia({
                                  kind: "youtube",
                                  youtubeId: short.youtubeId,
                                  title: short.speaker,
                                  subtitle: `${short.topic} (${short.viewsLabel})`,
                                  orientation: "portrait",
                                  externalUrl: short.youtubeUrl,
                                });
                              }}
                              className="app-tap pointer-events-auto inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-white/25 bg-[#030507]/80 px-2.5 text-[11px] font-semibold text-white backdrop-blur-sm transition hover:border-[#67c7f2] sm:px-3 sm:text-xs"
                            >
                              Expand
                            </button>
                          </div>
                        </>
                      )}
                    </Tilt3DCard>

                    {/* Creator Attribution Row below reel */}
                    <div className="flex items-center gap-2.5 px-0.5 sm:gap-3 sm:px-1">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#149bdd]/40 bg-[#149bdd]/15 font-display text-[11px] font-bold text-[#67c7f2] sm:h-8 sm:w-8 sm:text-xs">
                        {short.show === "Business Couch Show" ? "BC" : "CC"}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-display text-xs font-semibold text-white sm:text-sm">
                          {short.speaker}
                        </p>
                        <p className="truncate text-[11px] text-[#b0bac5] sm:text-xs">
                          {short.viewsLabel}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">

        {/* Pro video editing & Doctor Reel Shoot split section with Parallax */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 border-t border-white/15 pt-10 md:grid-cols-2 md:gap-10 lg:mt-24 lg:gap-14 lg:pt-16">
          <div className="flex flex-col gap-5 sm:gap-6 lg:gap-7">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-5xl">
              Batch doctor reel shoots and pro editing
            </h3>

            <div className="space-y-4 sm:space-y-6">
              <div>
                <div className="flex items-center gap-2.5">
                  <Check className="h-5 w-5 shrink-0 text-[#67c7f2]" aria-hidden="true" />
                  <h4 className="font-display text-base font-semibold text-white sm:text-lg">
                    10 to 15 Reels in One Studio Sitting
                  </h4>
                </div>
                <p className="mt-1 pl-7 text-xs leading-relaxed text-[#b0bac5] sm:mt-1.5 sm:text-sm lg:text-base">
                  Designed around busy hospital and OPD schedules. Arrive with zero
                  memorisation pressure: our producer guides each prompt with teleprompter
                  and multi-angle lighting ready.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2.5">
                  <Check className="h-5 w-5 shrink-0 text-[#67c7f2]" aria-hidden="true" />
                  <h4 className="font-display text-base font-semibold text-white sm:text-lg">
                    Clinical Graphics, Subtitles &amp; Medical B-Roll
                  </h4>
                </div>
                <p className="mt-1 pl-7 text-xs leading-relaxed text-[#b0bac5] sm:mt-1.5 sm:text-sm lg:text-base">
                  Every short-form reel is cut for retention with clean typography,
                  verified terminology captions, subtle visual context, and doctor
                  sign-off before publishing.
                </p>
              </div>
            </div>

            <div>
              <button
                type="button"
                data-text="Book Doctor Reel Shoot"
                onClick={() => onBookClick("Reel Shoots for Doctors")}
                className="btn-slide btn-slide-cyan app-tap min-h-[46px] px-6 text-xs sm:min-h-[48px] sm:px-7 sm:text-base"
              >
                <span className="btn-slide-label">Book Doctor Reel Shoot</span>
              </button>
            </div>
          </div>

          {/* Right Loop Video Card with Parallax & Frosted Glass Pill */}
          <div ref={batchPreviewRef}>
            <Tilt3DCard className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0b0f14] lg:min-h-[460px]">
              <AutoPlayVideo
                src="/sociium-brand-journey.mp4"
                poster="/clinical-coffee-studio.jpg"
                preload="auto"
                ariaLabel="Doctor reel production and editing showcase"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030507]/70 via-transparent to-transparent"
              />
              <button
                type="button"
                onClick={() =>
                  onPlayMedia({
                    kind: "mp4",
                    src: "/sociium-brand-journey.mp4",
                    title: "SOCIIUM Studio Production & Editing Reel",
                    subtitle: "Batch reel shoots, editing, and brand storytelling",
                  })
                }
                className="app-tap absolute bottom-4 right-4 z-10 inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-white/20 bg-[#030507]/75 py-1 pl-4 pr-1.5 text-xs font-medium text-white backdrop-blur-xl transition hover:border-[#67c7f2] sm:bottom-5 sm:right-5 sm:gap-3 sm:pl-5 sm:text-sm"
              >
                <span>Watch preview</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#030507] sm:h-9 sm:w-9">
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" aria-hidden="true" />
                </span>
              </button>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
}
