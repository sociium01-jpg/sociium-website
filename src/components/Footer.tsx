import type { ServiceInterest } from "../data/sociiumData";
import { PlatformLogo } from "./PodcastPlatformBadges";

const CURRENT_YEAR = new Date().getFullYear();

const CLINICAL_COFFEE_FOOTER_LINKS = [
  {
    id: "spotify" as const,
    label: "Spotify",
    url: "https://open.spotify.com/show/7Dx12PEEe3t48HUndFcZyB",
  },
  {
    id: "apple" as const,
    label: "Apple Podcasts",
    url: "https://podcasts.apple.com/in/podcast/clinical-coffee/id1892364540",
  },
  {
    id: "amazon" as const,
    label: "Amazon Music",
    url: "https://music.amazon.com/podcasts/229b4438-4e85-471f-94ca-1485c9e51f81",
  },
  {
    id: "youtube" as const,
    label: "YouTube",
    url: "https://www.youtube.com/@ClinicalCoffee",
  },
];

interface FooterProps {
  onBookClick: (interest: ServiceInterest) => void;
}

export function Footer({ onBookClick }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-white/15 bg-[#030507] pt-12 pb-24 sm:pt-16 lg:pt-20 lg:pb-14">
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Centered Closing CTA matching Poddster .footer__title + .footer__buttons */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Have questions?
          </h2>
          <p className="mt-3 text-sm text-[#b0bac5] sm:mt-4 sm:text-base lg:text-lg">
            We have answers. Tell us what you want to record, brand, or build.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3 sm:mt-8 sm:gap-4">
            <button
              type="button"
              data-text="Contact Us"
              onClick={() => onBookClick("Clinical Coffee Podcast (Guest / Hospital)")}
              className="btn-slide btn-slide-cyan app-tap min-h-[46px] px-6 text-xs sm:min-h-[48px] sm:px-8 sm:text-base"
            >
              <span className="btn-slide-label">Contact Us</span>
            </button>
            <button
              type="button"
              data-text="Book Doctor Reels"
              onClick={() => onBookClick("Reel Shoots for Doctors")}
              className="btn-slide btn-slide-dark app-tap min-h-[46px] px-6 text-xs sm:min-h-[48px] sm:px-8 sm:text-base"
            >
              <span className="btn-slide-label">Book Doctor Reels</span>
            </button>
          </div>

          <a
            href="#top"
            aria-label="SOCIIUM Home"
            className="mt-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center lg:mt-16"
          >
            <img
              src="/sociium-logo-white-tm.png"
              alt="SOCIIUM"
              width={160}
              height={42}
              loading="lazy"
              className="h-8 w-auto object-contain lg:h-9"
            />
          </a>
        </div>

        {/* Bottom 3-Column Row matching Poddster .footer__bottom */}
        <div className="mt-10 grid grid-cols-1 items-center gap-5 border-t border-white/15 pt-6 text-sm text-[#b0bac5] lg:mt-14 lg:grid-cols-3 lg:gap-6 lg:pt-8">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-start">
            <a href="#podcasts" className="inline-flex min-h-[44px] items-center transition hover:text-white">
              Podcasts
            </a>
            <a href="#doctor-reels" className="inline-flex min-h-[44px] items-center transition hover:text-white">
              Doctor Reels
            </a>
            <a href="#doctor-branding" className="inline-flex min-h-[44px] items-center transition hover:text-white">
              Doctor Branding
            </a>
            <a href="#websites" className="inline-flex min-h-[44px] items-center transition hover:text-white">
              D2C &amp; B2B Web
            </a>
            <a href="#journal" className="inline-flex min-h-[44px] items-center transition hover:text-white">
              Journal
            </a>
          </div>

          <div className="flex flex-col items-center gap-2.5">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9fb0c2]">
                Clinical Coffee:
              </span>
              {CLINICAL_COFFEE_FOOTER_LINKS.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Listen to Clinical Coffee on ${platform.label}`}
                  title={`Clinical Coffee on ${platform.label}`}
                  className="app-tap flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition hover:-translate-y-0.5 hover:border-[#67c7f2]"
                >
                  <PlatformLogo id={platform.id} className="h-5 w-5" />
                </a>
              ))}
            </div>
            <a
              href="https://www.youtube.com/@TheBusinessCouchShow"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Business Couch Show YouTube channel"
              className="app-tap inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 px-3.5 text-xs font-medium text-white transition hover:border-[#67c7f2] hover:text-[#67c7f2]"
            >
              <PlatformLogo id="youtube" className="h-4 w-4" />
              Business Couch Show
            </a>
          </div>

          <div className="flex flex-col items-center gap-1 text-center lg:items-end lg:text-right">
            <p>© {CURRENT_YEAR} SOCIIUM · Hyderabad, India</p>
            <p className="text-xs">
              <a href="tel:+918008393915" className="inline-flex min-h-[44px] items-center px-1 hover:text-white">
                +91 80083 93915
              </a>{" "}
              ·{" "}
              <a href="mailto:sociium01@gmail.com" className="inline-flex min-h-[44px] items-center px-1 hover:text-white">
                sociium01@gmail.com
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Poddster .footer__bg ambient bottom horizon glow in SOCIIUM Cyan */}
      <div
        aria-hidden="true"
        className="footer-cyan-horizon absolute -bottom-10 left-0 right-0 h-20 w-full"
      />
    </footer>
  );
}
