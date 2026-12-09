import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Tilt3DCard } from "./Tilt3DCard";
import { bindParallaxCardDrift, observeRevealGroup } from "../utils/revealOnView";

gsap.registerPlugin(useGSAP);

const ROTATING_WORDS = [
  "Podcasts",
  "Doctor Reels",
  "Medical Brands",
  "D2C Websites",
  "B2B Platforms",
];

const STRATEGY_CARDS = [
  {
    title: "Concept, Show Identity & Scripting",
    description:
      "We design your podcast format, doctor messaging angle, and visual identity before a camera turns on, removing guesswork from every shoot.",
    image: "/clinical-coffee-studio.jpg",
    alt: "Clinical Coffee healthcare podcast studio conversation",
  },
  {
    title: "Turn-Key 4K Studio Production",
    description:
      "Walk into our studio ready to speak. Multi-cam framing, studio lighting, crystal audio, teleprompter support, and directing are handled end to end.",
    image: "/business-couch-suit.jpg",
    alt: "Business Couch Show multi-camera studio setup",
  },
  {
    title: "AI Repurposing & Growth Systems",
    description:
      "One recording fuels YouTube episodes, 10 to 15 vertical Doctor Reels, LinkedIn clips, patient education articles, and measurable digital growth.",
    image: "/founder-aravind-menon.jpg",
    alt: "SOCIIUM founder Aravind Menon speaking in studio",
  },
];

export function RotatingCreateSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cleanReveal = observeRevealGroup(sectionRef.current, ".pillar-card-anim", {
      y: 44,
      scale: 0.94,
      stagger: 0.11,
    });
    const cleanDrift = bindParallaxCardDrift(sectionRef.current, ".pillar-drift-wrap");
    return () => {
      cleanReveal();
      cleanDrift();
    };
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const track = trackRef.current;
      if (track) {
        const items = ROTATING_WORDS.length;
        const tl = gsap.timeline({ repeat: -1 });
        for (let i = 1; i <= items; i++) {
          tl.to(track, {
            yPercent: -(100 / (items + 1)) * i,
            duration: 0.55,
            ease: "power3.inOut",
            delay: 1.5,
          });
        }
        tl.set(track, { yPercent: 0 });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-[#030507] py-10 sm:py-14 lg:py-24">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Poddster .create__title-2 rotating word header */}
        <div className="mb-6 flex flex-col items-center justify-center gap-1.5 text-center md:mb-10 md:flex-row md:gap-3 lg:mb-14">
          <h2 className="font-display text-2xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
            We help you create
          </h2>
          <div className="h-[34px] overflow-hidden sm:h-[46px] lg:h-[54px]">
            <div ref={trackRef} className="flex flex-col">
              {[...ROTATING_WORDS, ROTATING_WORDS[0]].map((word, idx) => (
                <span
                  key={idx}
                  className="text-gradient-cyan flex h-[34px] items-center justify-center font-display text-2xl font-semibold leading-[1.1] tracking-tight sm:h-[46px] sm:text-4xl md:justify-start lg:h-[54px] lg:text-5xl"
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Horizontal Snap App Rail on Mobile/Tablet, Interactive 3D Grid on Desktop */}
        <div className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 no-scrollbar sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
          {STRATEGY_CARDS.map((card, idx) => (
            <div
              key={card.title}
              className="pillar-drift-wrap flex w-[82%] shrink-0 snap-start sm:w-[48%] lg:w-auto"
            >
              <Tilt3DCard className="pillar-card-anim flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#16181c] hover:border-[#67c7f2]/55">
                <article className="flex h-full flex-col justify-between">
                  <div className="p-4 sm:p-5 lg:p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#67c7f2] lg:hidden">
                    0{idx + 1} · Pillar
                  </span>
                  <h3 className="mt-0.5 font-display text-lg font-semibold text-white sm:text-xl lg:mt-0">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#b0bac5] sm:text-sm lg:mt-3 lg:text-base">
                    {card.description}
                  </p>
                </div>
                <div className="relative aspect-[16/9] w-full overflow-hidden lg:aspect-[16/10]">
                  <img
                    src={card.image}
                    alt={card.alt}
                    width={1200}
                    height={750}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16181c]/70 via-transparent to-transparent"
                  />
                </div>
              </article>
              </Tilt3DCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
