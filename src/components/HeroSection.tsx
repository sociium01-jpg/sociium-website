import { useRef, useState } from "react";
import { MapPin, Pause, Play } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { HERO_MARQUEE_ITEMS, type ServiceInterest } from "../data/sociiumData";

gsap.registerPlugin(useGSAP);

interface HeroSectionProps {
  onBookClick: (interest: ServiceInterest) => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });
    },
    { scope: heroRef }
  );

  const toggleHeroVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-[#030507] pt-5 pb-4 sm:pt-8 md:py-10 lg:flex lg:min-h-[calc(100svh-96px)] lg:flex-col lg:justify-between lg:pt-16 lg:pb-8"
    >
      {/* Subtle single accent glow matching Poddster right-side ambient glow in SOCIIUM Cyan */}
      <div
        aria-hidden="true"
        className="cyan-glow-radial pointer-events-none absolute -right-24 top-12 h-[320px] w-[320px] rounded-full opacity-70 lg:h-[420px] lg:w-[420px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1.06fr_0.94fr] md:gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          {/* Left Column */}
          <div>
            <h1 className="hero-stagger font-display text-[1.95rem] font-semibold leading-[1.06] tracking-tight text-white sm:text-4xl md:text-[2.5rem] lg:text-[3.75rem] lg:leading-[1.03]">
              Podcasts, Doctor Media &amp; Digital Systems Built to Lead.
            </h1>

            <p className="hero-stagger mt-3 max-w-xl text-sm leading-relaxed text-[#c3cdd8] sm:mt-4 sm:text-base lg:mt-5 lg:text-lg">
              Home of <strong className="font-semibold text-white">Clinical Coffee</strong> and{" "}
              <strong className="font-semibold text-white">The Business Couch Show</strong>. Studio
              podcasts, doctor reel shoots, healthcare social branding, and
              D2C &amp; B2B websites from Hyderabad.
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
                  className="app-tap inline-flex min-h-[44px] shrink-0 snap-start items-center rounded-full border border-white/15 bg-[#0b0f14] px-3.5 text-xs font-medium text-white/90 hover:border-[#67c7f2]/60"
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

            {/* Locations Row matching Poddster .re-hero__info */}
            <div className="hero-stagger mt-4 flex flex-wrap items-center gap-4 text-xs text-white/90 sm:mt-6 sm:text-sm lg:mt-8 lg:gap-5">
              <div className="inline-flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 sm:h-8 sm:w-8">
                  <MapPin className="h-3.5 w-3.5 text-[#67c7f2] sm:h-4 sm:w-4" aria-hidden="true" />
                </span>
                <span>Hyderabad Studio</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 sm:h-8 sm:w-8">
                  <MapPin className="h-3.5 w-3.5 text-[#67c7f2] sm:h-4 sm:w-4" aria-hidden="true" />
                </span>
                <span>Serving Across India</span>
              </div>
            </div>
          </div>

          {/* Right Column: Framed Studio Video Card matching Poddster .re-hero__right.new */}
          <div className="hero-stagger relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-white/15 bg-[#0b0f14] shadow-2xl sm:border-4 lg:aspect-[3/2]">
            <video
              ref={videoRef}
              src="/sociium-hero-film.mp4"
              poster="/clinical-coffee-studio.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="SOCIIUM studio and creative production showreel"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030507]/70 via-transparent to-transparent"
            />
            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 sm:bottom-3 sm:left-4 sm:right-4">
              <span className="rounded-full border border-white/20 bg-[#030507]/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md sm:px-3 sm:py-1.5 sm:text-xs">
                SOCIIUM Studio Reel · 4K
              </span>
              <button
                type="button"
                onClick={toggleHeroVideo}
                aria-label={isPlaying ? "Pause hero video" : "Play hero video"}
                className="app-tap flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#030507]/80 text-white backdrop-blur-md transition hover:border-[#67c7f2]"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Seamless Marquee Strip (compact on mobile/tablet) */}
      <div className="marquee-wrapper relative mt-6 border-t border-white/10 pt-4 lg:mt-14 lg:pt-6">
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
              className="inline-flex items-center gap-8 whitespace-nowrap font-display text-xs font-medium uppercase tracking-[0.12em] text-white/70 sm:text-sm lg:gap-10"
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
