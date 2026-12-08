import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import type { ServiceInterest } from "../data/sociiumData";

interface NavbarProps {
  onBookClick: (interest: ServiceInterest) => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showsOpen, setShowsOpen] = useState(false);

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
      {/* Top Announcement Ticker (matches Poddster .track bar in SOCIIUM Cyan) */}
      <div className="sociium-ticker-bg marquee-wrapper relative z-50 flex h-[32px] w-full items-center overflow-hidden">
        <a
          href="#podcasts"
          className="flex w-full items-center overflow-hidden text-xs font-medium tracking-wide text-white no-underline"
        >
          <div className="marquee-track flex items-center gap-8">
            {Array.from({ length: 8 }).map((_, idx) => (
              <span key={idx} className="inline-flex items-center gap-4 whitespace-nowrap px-2">
                <span>Clinical Coffee Podcast (21.6K+ Subscribers)</span>
                <span aria-hidden="true">→</span>
                <span>The Business Couch Show</span>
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
      <header className="sticky top-0 z-40 border-b border-white/15 bg-[#030507]/85 backdrop-blur-md">
        <div className="mx-auto flex h-[64px] w-full max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#top"
            aria-label="SOCIIUM Home"
            className="flex shrink-0 items-center py-1"
            onClick={handleNavClick}
          >
            <img
              src="/sociium-logo-white-tm.png"
              alt="SOCIIUM"
              width={144}
              height={38}
              className="h-8 w-auto object-contain sm:h-9"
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

          {/* Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+918008393915"
              className="hidden min-h-[44px] items-center px-2 text-sm font-medium text-[#b0bac5] transition hover:text-white xl:inline-flex"
            >
              +91 80083 93915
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
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="flex max-h-[calc(100dvh-96px)] flex-col overflow-y-auto border-t border-white/15 bg-[#030507] px-5 py-5 lg:hidden"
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
      </header>
    </>
  );
}
