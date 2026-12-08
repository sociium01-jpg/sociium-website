import gsap from "gsap";

interface RevealOptions {
  y?: number;
  stagger?: number;
  duration?: number;
  rootMargin?: string;
}

/**
 * Animates matching child elements when their container enters (or has passed)
 * the viewport via IntersectionObserver, avoiding ScrollTrigger offset staleness
 * across dynamic carousels and instant anchor jumps.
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
    y = 22,
    stagger = 0.075,
    duration = 0.58,
    rootMargin = "160px 0px",
  } = options;

  let revealed = false;

  const revealNow = () => {
    if (revealed) return;
    revealed = true;
    gsap.killTweensOf(targets);
    gsap.fromTo(
      targets,
      { y, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger,
        duration,
        ease: "power2.out",
        clearProps: "transform,opacity",
        overwrite: "auto",
      }
    );
  };

  // Already in or above viewport on mount — reveal without hiding.
  const initialRect = container.getBoundingClientRect();
  if (initialRect.top <= window.innerHeight + 120) {
    revealNow();
    return () => {
      gsap.killTweensOf(targets);
    };
  }

  gsap.set(targets, { y, opacity: 0 });

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (
          entry.isIntersecting ||
          entry.boundingClientRect.top <= window.innerHeight + 160
        ) {
          revealNow();
          observer.disconnect();
          break;
        }
      }
    },
    { rootMargin, threshold: 0.01 }
  );

  observer.observe(container);

  return () => {
    observer.disconnect();
    gsap.killTweensOf(targets);
  };
}
