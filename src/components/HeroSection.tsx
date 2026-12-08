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
      className="relative overflow-hidden bg-[#030507] pt-12 pb-8 sm:pt-16 lg:min-h-[calc(100svh-96px)] lg:flex lg:flex-col lg:justify-between"
    >
      {/* Subtle single accent glow matching Poddster right-side ambient glow in SOCIIUM Cyan */}
      <div
        aria-hidden="true"
        className="cyan-glow-radial pointer-events-none absolute -right-24 top-12 h-[420px] w-[420px] rounded-full opacity-70"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          {/* Left Column */}
          <div>
            <h1 className="hero-stagger font-display text-4xl font-semibold leading-[1.03] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
              Podcasts, Doctor Media &amp; Digital Systems Built to Lead.
            </h1>

            <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-[#c3cdd8] sm:text-lg">
              Home of <strong className="font-semibold text-white">Clinical Coffee</strong> and{" "}
              <strong className="font-semibold text-white">The Business Couch Show</strong>. We
              produce studio podcasts, doctor reel shoots, healthcare social branding, and
              high-converting D2C and B2B websites from Hyderabad.
            </p>

            <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                data-text="Book Podcast / Shoot"
                onClick={() => onBookClick("Clinical Coffee Podcast (Guest / Hospital)")}
                className="btn-slide btn-slide-cyan min-h-[48px] px-7 text-sm sm:text-base"
              >
                <span className="btn-slide-label">Book Podcast / Shoot</span>
              </button>

              <a
                href="#podcasts"
                data-text="Explore Shows"
                className="btn-slide btn-slide-white min-h-[48px] px-7 text-sm sm:text-base"
              >
                <span className="btn-slide-label">Explore Shows</span>
              </a>
            </div>

            {/* Locations Row matching Poddster .re-hero__info */}
            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-5 text-sm text-white/90">
              <div className="inline-flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5">
                  <MapPin className="h-4 w-4 text-[#67c7f2]" aria-hidden="true" />
                </span>
                <span>Hyderabad Studio</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5">
                  <MapPin className="h-4 w-4 text-[#67c7f2]" aria-hidden="true" />
                </span>
                <span>Serving Across India</span>
              </div>
            </div>
          </div>

          {/* Right Column: Framed Studio Video Card matching Poddster .re-hero__right.new */}
          <div className="hero-stagger relative aspect-[3/2] w-full overflow-hidden rounded-2xl border-4 border-white/15 bg-[#0b0f14] shadow-2xl">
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
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
              <span className="rounded-full border border-white/20 bg-[#030507]/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                SOCIIUM Studio Reel · 4K Production
              </span>
              <button
                type="button"
                onClick={toggleHeroVideo}
                aria-label={isPlaying ? "Pause hero video" : "Play hero video"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#030507]/80 text-white backdrop-blur-md transition hover:border-[#67c7f2]"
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

      {/* Bottom Seamless Marquee Strip (matching Poddster hero bottom marquee with real SOCIIUM shows & ecosystem) */}
      <div className="marquee-wrapper relative mt-10 border-t border-white/10 pt-6 lg:mt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#030507] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#030507] to-transparent"
        />
        <div className="marquee-track flex items-center gap-10">
          {[...HERO_MARQUEE_ITEMS, ...HERO_MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-10 whitespace-nowrap font-display text-sm font-medium uppercase tracking-[0.12em] text-white/70"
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
