import { useEffect, useRef, useState } from "react";
import Swiper from "swiper";
import { Navigation } from "swiper/modules";
import { ArrowLeft, ArrowRight, Check, Play } from "lucide-react";
import { DOCTOR_SHORTS, type ServiceInterest } from "../data/sociiumData";
import type { LightboxMedia } from "./VideoLightboxModal";

interface DoctorReelsSectionProps {
  onPlayMedia: (media: LightboxMedia) => void;
  onBookClick: (interest: ServiceInterest) => void;
}

export function DoctorReelsSection({
  onPlayMedia,
  onBookClick,
}: DoctorReelsSectionProps) {
  const [activeInlineShortId, setActiveInlineShortId] = useState<string | null>(
    null
  );
  const swiperRef = useRef<HTMLDivElement>(null);
  const swiperInstance = useRef<Swiper | null>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!swiperRef.current) return;
    swiperInstance.current?.destroy(true, true);
    swiperInstance.current = new Swiper(swiperRef.current, {
      modules: [Navigation],
      slidesPerView: 1.35,
      spaceBetween: 16,
      navigation: {
        prevEl: prevRef.current,
        nextEl: nextRef.current,
      },
      breakpoints: {
        480: { slidesPerView: 2.1, spaceBetween: 16 },
        768: { slidesPerView: 3.1, spaceBetween: 20 },
        1024: { slidesPerView: 4.2, spaceBetween: 22 },
      },
    });
    return () => {
      swiperInstance.current?.destroy(true, true);
    };
  }, []);

  return (
    <section
      id="doctor-reels"
      className="overflow-hidden border-t border-white/10 bg-[#030507] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        {/* Header matching Poddster .shorts__title */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#67c7f2]">
              Reel Shoots for Doctors
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Doctor Reels that patients actually watch
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#b0bac5] sm:text-base">
              Real vertical YouTube Shorts filmed with specialists on{" "}
              <strong className="text-white">Clinical Coffee</strong>. Tap any reel to
              play it right here or in fullscreen.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-end">
            <button
              ref={prevRef}
              type="button"
              aria-label="Previous doctor reel"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white hover:text-[#030507]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              ref={nextRef}
              type="button"
              aria-label="Next doctor reel"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white hover:text-[#030507]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 9:16 Vertical Shorts Carousel (matching Poddster .shorts-swiper) */}
        <div className="mt-10">
          <div ref={swiperRef} className="swiper !overflow-visible">
            <div className="swiper-wrapper">
              {DOCTOR_SHORTS.map((short) => {
                const isPlayingInline = activeInlineShortId === short.id;
                return (
                  <div key={short.id} className="swiper-slide">
                    <div className="flex flex-col gap-3.5">
                      <div className="group relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0b0f14]">
                        {isPlayingInline ? (
                          <iframe
                            className="h-full w-full"
                            src={`https://www.youtube-nocookie.com/embed/${short.youtubeId}?autoplay=1&rel=0&playsinline=1`}
                            title={short.topic}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                          />
                        ) : (
                          <>
                            <img
                              src={short.thumbnail}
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
                              onClick={() => setActiveInlineShortId(short.id)}
                              className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center"
                            >
                              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#030507] shadow-lg transition duration-300 group-hover:scale-110 group-hover:bg-[#67c7f2]">
                                <Play
                                  className="ml-0.5 h-6 w-6 fill-current"
                                  aria-hidden="true"
                                />
                              </span>
                            </button>

                            <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                              <p className="line-clamp-2 pb-1 text-left text-xs font-medium leading-snug text-white">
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
                                className="pointer-events-auto inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-white/25 bg-[#030507]/80 px-3 text-xs font-semibold text-white backdrop-blur-sm transition hover:border-[#67c7f2]"
                              >
                                Expand
                              </button>
                            </div>
                          </>
                        )}
                      </div>

                      {/* Creator Attribution Row below reel */}
                      <div className="flex items-center gap-3 px-1">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#149bdd]/40 bg-[#149bdd]/15 font-display text-xs font-bold text-[#67c7f2]">
                          CC
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-display text-sm font-semibold text-white">
                            {short.speaker}
                          </p>
                          <p className="truncate text-xs text-[#b0bac5]">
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

        {/* Poddster .explain "Pro video editing & Doctor Reel Shoot" split section */}
        <div className="mt-24 grid grid-cols-1 items-center gap-10 border-t border-white/15 pt-16 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col gap-7">
            <h3 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Batch doctor reel shoots and pro editing
            </h3>

            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2.5">
                  <Check className="h-5 w-5 shrink-0 text-[#67c7f2]" aria-hidden="true" />
                  <h4 className="font-display text-lg font-semibold text-white">
                    10 to 15 Reels in One Studio Sitting
                  </h4>
                </div>
                <p className="mt-1.5 pl-7 text-sm leading-relaxed text-[#b0bac5] sm:text-base">
                  Designed around busy hospital and OPD schedules. Arrive with zero
                  memorisation pressure: our producer guides each prompt with teleprompter
                  and multi-angle lighting ready.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2.5">
                  <Check className="h-5 w-5 shrink-0 text-[#67c7f2]" aria-hidden="true" />
                  <h4 className="font-display text-lg font-semibold text-white">
                    Clinical Graphics, Subtitles &amp; Medical B-Roll
                  </h4>
                </div>
                <p className="mt-1.5 pl-7 text-sm leading-relaxed text-[#b0bac5] sm:text-base">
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
                className="btn-slide btn-slide-cyan min-h-[48px] px-7 text-sm sm:text-base"
              >
                <span className="btn-slide-label">Book Doctor Reel Shoot</span>
              </button>
            </div>
          </div>

          {/* Right Loop Video Card with Poddster's Watch Video frosted pill */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0b0f14] lg:min-h-[460px]">
            <video
              src="/sociium-brand-journey.mp4"
              poster="/clinical-coffee-studio.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Doctor reel production and editing showcase"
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
              className="absolute bottom-5 right-5 inline-flex min-h-[46px] items-center gap-3 rounded-full border border-white/20 bg-[#030507]/70 py-1 pl-5 pr-1.5 text-sm font-medium text-white backdrop-blur-xl transition hover:border-[#67c7f2]"
            >
              <span>Watch preview</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#030507]">
                <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
