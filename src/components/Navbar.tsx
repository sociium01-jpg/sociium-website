import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import type { ServiceInterest } from "../data/sociiumData";

interface NavbarProps {
  onBookClick: (interest: ServiceInterest) => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showsOpen, setShowsOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateProgress = () => {
      const bar = progressRef.current;
      if (!bar) return;
      const docH =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
      bar.style.transform = `scaleX(${pct.toFixed(4)})`;
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setShowsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
    setShowsOpen(false);
  };

  return (
    <>
      {/* Top Announcement Ticker (compact on mobile/tablet) */}
      <div className="sociium-ticker-bg marquee-wrapper relative z-50 flex h-[28px] w-full items-center overflow-hidden lg:h-[32px]">
        <a
          href="#podcasts"
          className="flex w-full items-center overflow-hidden text-[11px] font-medium tracking-wide text-white no-underline lg:text-xs"
        >
          <div className="marquee-track flex items-center gap-8">
            {Array.from({ length: 8 }).map((_, idx) => (
              <span key={idx} className="inline-flex items-center gap-4 whitespace-nowrap px-2">
                <span>Clinical Coffee Podcast (30.6K+ Subscribers · 19.3L+ Views)</span>
                <span aria-hidden="true">→</span>
                <span>The Business Couch Show (16.3K+ Subscribers)</span>
                <span aria-hidden="true">→</span>
                <span>Doctor Reel Shoots &amp; Medical Branding</span>
                <span aria-hidden="true">→</span>
                <span>Book a Session in Hyderabad</span>
              </span>
            ))}
          </div>
        </a>
      </div>

      {/* Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-white/15 bg-[#030507]/90 backdrop-blur-md">
        <div className="mx-auto flex h-[56px] w-full max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-6 lg:h-[64px] lg:gap-4 lg:px-8">
          <a
            href="#top"
            aria-label="SOCIIUM Home"
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center py-1"
            onClick={handleNavClick}
          >
            <img
              src="/sociium-logo-white-tm.png"
              alt="SOCIIUM"
              width={144}
              height={38}
              className="h-7 w-auto object-contain sm:h-8 lg:h-9"
            />
          </a>

          {/* Desktop Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            <div
              className="relative"
              onMouseEnter={() => setShowsOpen(true)}
              onMouseLeave={() => setShowsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={showsOpen}
                onClick={() => setShowsOpen((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Podcasts
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    showsOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {showsOpen && (
                <div className="absolute left-0 top-full pt-2">
                  <div className="flex w-64 flex-col gap-1 rounded-2xl border border-white/15 bg-[#0b0f14] p-2 shadow-2xl">
                    <a
                      href="#podcasts"
                      onClick={handleNavClick}
                      className="rounded-lg px-3.5 py-2.5 text-sm text-white transition hover:bg-white/10"
                    >
                      Clinical Coffee Podcast
                    </a>
                    <a
                      href="#podcasts"
                      onClick={handleNavClick}
                      className="rounded-lg px-3.5 py-2.5 text-sm text-white transition hover:bg-white/10"
                    >
                      The Business Couch Show
                    </a>
                    <a
                      href="#episodes"
                      onClick={handleNavClick}
                      className="rounded-lg px-3.5 py-2.5 text-sm text-white transition hover:bg-white/10"
                    >
                      Featured Episodes
                    </a>
                  </div>
                </div>
              )}
            </div>

            <a
              href="#doctor-reels"
              className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Doctor Reels
            </a>
            <a
              href="#doctor-branding"
              className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Doctor Branding
            </a>
            <a
              href="#websites"
              className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-white transition hover:bg-white/10"
            >
              D2C &amp; B2B Web
            </a>
            <a
              href="#journal"
              className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Journal
            </a>
            <a
              href="#contact-form"
              className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Contact
            </a>
          </nav>

          {/* Desktop CTA & Mobile/Tablet Compact App Controls */}
          <div className="flex items-center gap-2 lg:gap-3">
            <a
              href="tel:+918008393915"
              className="hidden min-h-[44px] items-center px-2 text-sm font-medium text-[#b0bac5] transition hover:text-white xl:inline-flex"
            >
              +91 80083 93915
            </a>

            <a
              href="tel:+918008393915"
              className="app-tap inline-flex min-h-[44px] items-center rounded-full border border-white/15 bg-white/5 px-3 text-xs font-medium text-white transition hover:border-[#67c7f2] lg:hidden"
            >
              Call Studio
            </a>

            <button
              type="button"
              data-text="Book a Shoot"
              onClick={() => onBookClick("Clinical Coffee Podcast (Guest / Hospital)")}
              className="btn-slide btn-slide-cyan hidden min-h-[40px] px-5 text-sm lg:inline-flex"
            >
              <span className="btn-slide-label">Book a Shoot</span>
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="app-tap inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 text-xs font-semibold text-white lg:hidden"
            >
              {mobileOpen ? (
                <>
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Close</span>
                </>
              ) : (
                <>
                  <Menu className="h-4 w-4" aria-hidden="true" />
                  <span>Menu</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="flex max-h-[calc(100dvh-96px)] flex-col overflow-y-auto border-t border-white/15 bg-[#030507] px-5 py-4 pb-24 lg:hidden"
          >
            <a
              href="#podcasts"
              onClick={handleNavClick}
              className="flex min-h-[48px] items-center border-b border-white/10 text-base font-medium text-white"
            >
              Clinical Coffee &amp; Business Couch Show
            </a>
            <a
              href="#doctor-reels"
              onClick={handleNavClick}
              className="flex min-h-[48px] items-center border-b border-white/10 text-base font-medium text-white"
            >
              Reel Shoots for Doctors
            </a>
            <a
              href="#doctor-branding"
              onClick={handleNavClick}
              className="flex min-h-[48px] items-center border-b border-white/10 text-base font-medium text-white"
            >
              Social Media &amp; Branding for Doctors
            </a>
            <a
              href="#websites"
              onClick={handleNavClick}
              className="flex min-h-[48px] items-center border-b border-white/10 text-base font-medium text-white"
            >
              Websites for D2C &amp; B2B
            </a>
            <a
              href="#journal"
              onClick={handleNavClick}
              className="flex min-h-[48px] items-center border-b border-white/10 text-base font-medium text-white"
            >
              The SOCIIUM Journal
            </a>
            <a
              href="#contact-form"
              onClick={handleNavClick}
              className="flex min-h-[48px] items-center border-b border-white/10 text-base font-medium text-white"
            >
              Contact &amp; Inquiry Form
            </a>

            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  handleNavClick();
                  onBookClick("Clinical Coffee Podcast (Guest / Hospital)");
                }}
                className="btn-slide btn-slide-cyan min-h-[48px] w-full text-sm"
              >
                Book a Podcast or Shoot
              </button>
              <a
                href="tel:+918008393915"
                className="btn-slide btn-slide-dark min-h-[48px] w-full text-sm"
              >
                Call +91 80083 93915
              </a>
            </div>
          </nav>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden bg-transparent"
        >
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[#149bdd] via-[#67c7f2] to-[#ffffff]"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </header>
    </>
  );
}
