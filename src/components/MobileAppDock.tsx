import { useEffect, useState } from "react";
import {
  CalendarCheck,
  Film,
  Globe,
  Mic,
  Sparkles,
} from "lucide-react";
import type { ServiceInterest } from "../data/sociiumData";

interface MobileAppDockProps {
  onBookClick: (interest: ServiceInterest) => void;
}

const DOCK_ITEMS = [
  { id: "podcasts", label: "Shows", href: "#podcasts", icon: Mic },
  { id: "doctor-reels", label: "Reels", href: "#doctor-reels", icon: Film },
  {
    id: "doctor-branding",
    label: "Brand",
    href: "#doctor-branding",
    icon: Sparkles,
  },
  { id: "websites", label: "Web", href: "#websites", icon: Globe },
] as const;

export function MobileAppDock({ onBookClick }: MobileAppDockProps) {
  const [activeId, setActiveId] = useState<string>("podcasts");

  useEffect(() => {
    const ids = [
      "top",
      "podcasts",
      "episodes",
      "doctor-reels",
      "doctor-branding",
      "websites",
      "journal",
      "contact-form",
    ];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length === 0) return;

        const id = visible[0].target.id;
        if (id === "episodes" || id === "top") {
          setActiveId("podcasts");
        } else {
          setActiveId(id);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Quick app navigation"
      className="fixed bottom-3 left-3 right-3 z-40 mx-auto max-w-[540px] lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="flex items-center justify-between gap-1 rounded-2xl border border-white/15 bg-[#0b0f14]/90 p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              aria-current={isActive ? "location" : undefined}
              className={`app-tap flex min-h-[46px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1.5 py-1 text-[11px] font-medium transition ${
                isActive
                  ? "bg-[#149bdd]/20 text-[#67c7f2]"
                  : "text-[#b0bac5] hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{item.label}</span>
            </a>
          );
        })}

        <button
          type="button"
          onClick={() => onBookClick("Reel Shoots for Doctors")}
          className="app-tap flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0a6da3] to-[#1084c0] px-3.5 text-xs font-semibold text-white shadow-md"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          <span>Book</span>
        </button>
      </div>
    </nav>
  );
}
