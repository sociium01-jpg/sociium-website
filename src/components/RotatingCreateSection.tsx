import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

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

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const track = trackRef.current;
      if (!track) return;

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
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-[#030507] py-16 sm:py-24">
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        {/* Poddster .create__title-2 rotating word header */}
        <div className="mb-12 flex flex-col items-center justify-center gap-2 text-center md:mb-16 md:flex-row md:gap-3">
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl">
            We help you create
          </h2>
          <div className="h-[38px] overflow-hidden sm:h-[54px]">
            <div ref={trackRef} className="flex flex-col">
              {[...ROTATING_WORDS, ROTATING_WORDS[0]].map((word, idx) => (
                <span
                  key={idx}
                  className="text-gradient-cyan flex h-[38px] items-center justify-center font-display text-3xl font-semibold leading-[1.1] tracking-tight sm:h-[54px] sm:text-5xl md:justify-start"
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Poddster 3-column framed production cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {STRATEGY_CARDS.map((card) => (
            <article
              key={card.title}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#16181c] transition duration-300 hover:border-[#67c7f2]/45"
            >
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-white">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#b0bac5] sm:text-base">
                  {card.description}
                </p>
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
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
          ))}
        </div>
      </div>
    </section>
  );
}
