import type { ServiceInterest } from "../data/sociiumData";

const CURRENT_YEAR = new Date().getFullYear();

function YouTubeIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </svg>
  );
}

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

          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <a
              href="https://www.youtube.com/@ClinicalCoffee"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Clinical Coffee YouTube channel"
              className="app-tap inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 px-3.5 text-xs font-medium text-white transition hover:border-[#67c7f2] hover:text-[#67c7f2]"
            >
              <YouTubeIcon />
              Clinical Coffee
            </a>
            <a
              href="https://www.youtube.com/@TheBusinessCouchShow"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Business Couch Show YouTube channel"
              className="app-tap inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 px-3.5 text-xs font-medium text-white transition hover:border-[#67c7f2] hover:text-[#67c7f2]"
            >
              <YouTubeIcon />
              Business Couch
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
