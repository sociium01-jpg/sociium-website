import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface RevealOptions {
  y?: number;
  scale?: number;
  stagger?: number;
  duration?: number;
}

/**
 * Triggers noticeable card-grid entrance animations precisely when the section
 * enters the visible viewport (never pre-firing 160px off-screen), while ensuring
 * elements jumped past via anchor links remain immediately visible.
 */
export function observeRevealGroup(
  container: HTMLElement | null,
  selector: string,
  options: RevealOptions = {}
): () => void {
  if (!container) return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {};
  }

  const targets = Array.from(container.querySelectorAll<HTMLElement>(selector));
  if (targets.length === 0) return () => {};

  const {
    y = 42,
    scale = 0.94,
    stagger = 0.09,
    duration = 0.72,
  } = options;

  let revealed = false;

  const revealNow = () => {
    if (revealed) return;
    revealed = true;
    gsap.killTweensOf(targets);
    gsap.fromTo(
      targets,
      { y, scale, opacity: 0.15 },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        stagger,
        duration,
        ease: "power3.out",
        clearProps: "transform,opacity",
        overwrite: "auto",
      }
    );
  };

  // Trigger at the visible viewport threshold; if user jumped past section, animate smoothly from subtle offset immediately.
  const initialRect = container.getBoundingClientRect();
  if (initialRect.top <= window.innerHeight * 0.9) {
    revealNow();
    return () => {
      gsap.killTweensOf(targets);
    };
  }

  gsap.set(targets, { y, scale, opacity: 0.15 });

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (
          entry.isIntersecting ||
          entry.boundingClientRect.top <= window.innerHeight * 0.92
        ) {
          revealNow();
          observer.disconnect();
          break;
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.04 }
  );

  observer.observe(container);

  return () => {
    observer.disconnect();
    gsap.killTweensOf(targets);
  };
}

/**
 * Adds subtle scrubbed multi-column vertical drift across desktop/tablet card grids
 * so cards visibly float at layered depths while scrolling.
 */
export function bindParallaxCardDrift(
  container: HTMLElement | null,
  selector: string
): () => void {
  if (!container) return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {};
  }

  const mm = gsap.matchMedia();
  mm.add("(min-width: 768px)", () => {
    const cards = Array.from(container.querySelectorAll<HTMLElement>(selector));
    cards.forEach((card, idx) => {
      const mod = idx % 3;
      const fromY = mod === 0 ? 18 : mod === 1 ? -12 : 24;
      const toY = mod === 0 ? -16 : mod === 1 ? 14 : -22;

      gsap.fromTo(
        card,
        { y: fromY },
        {
          y: toY,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.65,
          },
        }
      );
    });
  });

  return () => {
    mm.revert();
  };
}
