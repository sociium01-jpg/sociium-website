import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { RotatingCreateSection } from "./components/RotatingCreateSection";
import { PodcastShowcaseSection } from "./components/PodcastShowcaseSection";
import { DoctorReelsSection } from "./components/DoctorReelsSection";
import { DoctorBrandingSection } from "./components/DoctorBrandingSection";
import { WebsitesSection } from "./components/WebsitesSection";
import { JournalSection } from "./components/JournalSection";
import { EmbeddedContactSection } from "./components/EmbeddedContactSection";
import { Footer } from "./components/Footer";
import { MobileAppDock } from "./components/MobileAppDock";
import {
  VideoLightboxModal,
  type LightboxMedia,
} from "./components/VideoLightboxModal";
import { ArticleModal } from "./components/ArticleModal";
import type { JournalArticle } from "./data/journalData";
import type { ServiceInterest } from "./data/sociiumData";
import { useLatestYouTubeContent } from "./hooks/useLatestYouTubeContent";

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [activeMedia, setActiveMedia] = useState<LightboxMedia | null>(null);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(
    null
  );
  const [selectedInterest, setSelectedInterest] = useState<ServiceInterest>(
    "Clinical Coffee Podcast (Guest / Hospital)"
  );
  const { episodes, shorts, isLiveSynced } = useLatestYouTubeContent();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    // Synchronize Lenis smooth scrolling with GSAP ticker & ScrollTrigger
    const lenis = new Lenis({ autoRaf: false, lerp: 0.09, smoothWheel: true });
    lenisRef.current = lenis;

    const unsubscribeScroll = lenis.on("scroll", ScrollTrigger.update);
    const updateTicker = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      unsubscribeScroll();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleBookClick = (interest: ServiceInterest) => {
    setSelectedInterest(interest);
    const formEl = document.getElementById("contact-form");
    if (!formEl) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(formEl, { offset: -72 });
    } else {
      formEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#030507] text-white">
      <Navbar onBookClick={handleBookClick} />

      <main>
        {/* 1. Studio Hero */}
        <HeroSection
          episodes={episodes}
          onBookClick={handleBookClick}
          onPlayMedia={setActiveMedia}
        />

        {/* 2. Rotating Capabilities ("We help you create Podcasts / Doctor Reels / Medical Brands...") */}
        <RotatingCreateSection />

        {/* 3. Flagship Highlight: Clinical Coffee & Business Couch Show Podcasts + Embedded Episodes */}
        <PodcastShowcaseSection
          episodes={episodes}
          isLiveSynced={isLiveSynced}
          onPlayMedia={setActiveMedia}
          onBookClick={handleBookClick}
        />

        {/* 4. Reel Shoots for Doctors (9:16 Clinical Coffee & Business Couch Shorts + Studio Reel Editing) */}
        <DoctorReelsSection
          shorts={shorts}
          onPlayMedia={setActiveMedia}
          onBookClick={handleBookClick}
        />

        {/* 5. Social Media & Branding for Doctors + How It Works + Impact Spotlight */}
        <DoctorBrandingSection
          onBookClick={handleBookClick}
          onPlayMedia={setActiveMedia}
        />

        {/* 6. Websites for D2C & B2B (last service section before Journal) + Radial CTA + FAQs */}
        <WebsitesSection
          onBookClick={handleBookClick}
          onPlayMedia={setActiveMedia}
        />

        {/* 7. The SOCIIUM Journal */}
        <JournalSection onSelectArticle={setActiveArticle} />

        {/* 8. Embedded Inquiry Form & Contact Section */}
        <EmbeddedContactSection
          selectedInterest={selectedInterest}
          onInterestChange={setSelectedInterest}
        />
      </main>

      {/* 9. Footer */}
      <Footer onBookClick={handleBookClick} />

      {/* Mobile & Tablet Floating App Navigation Dock */}
      <MobileAppDock onBookClick={handleBookClick} />

      {/* Modals for Embedded YouTube Episodes, Portrait Shorts, Studio Reels & Journal Reading */}
      <VideoLightboxModal
        media={activeMedia}
        onClose={() => setActiveMedia(null)}
      />
      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onSelectInquiry={handleBookClick}
      />
    </div>
  );
}

export default App;
