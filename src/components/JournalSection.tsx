import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { JOURNAL_ARTICLES, type JournalArticle } from "../data/journalData";
import { Tilt3DCard } from "./Tilt3DCard";
import { bindParallaxCardDrift, observeRevealGroup } from "../utils/revealOnView";

type JournalFilter = "All" | "Podcasts" | "AI & Film" | "Growth & Ops";

const JOURNAL_FILTERS: JournalFilter[] = [
  "All",
  "Podcasts",
  "AI & Film",
  "Growth & Ops",
];

function matchesJournalFilter(article: JournalArticle, filter: JournalFilter) {
  if (filter === "All") return true;
  const c = article.category.toLowerCase();
  if (filter === "Podcasts") return c.includes("podcast") || c.includes("thought leadership");
  if (filter === "AI & Film") return c.includes("film") || c.includes("software");
  return c.includes("marketing") || c.includes("automation") || c.includes("intelligence");
}

interface JournalSectionProps {
  onSelectArticle: (article: JournalArticle) => void;
}

export function JournalSection({ onSelectArticle }: JournalSectionProps) {
  const [filter, setFilter] = useState<JournalFilter>("All");
  const journalRef = useRef<HTMLElement>(null);

  const visibleArticles = useMemo(
    () => JOURNAL_ARTICLES.filter((a) => matchesJournalFilter(a, filter)),
    [filter]
  );

  useEffect(() => {
    const cleanReveal = observeRevealGroup(journalRef.current, ".journal-card-anim", {
      y: 44,
      scale: 0.95,
      stagger: 0.1,
    });
    const cleanDrift = bindParallaxCardDrift(journalRef.current, ".journal-drift-wrap");
    return () => {
      cleanReveal();
      cleanDrift();
    };
  }, []);

  return (
    <section
      id="journal"
      ref={journalRef}
      aria-labelledby="journal-heading"
      className="border-t border-white/15 bg-[#030507] py-12 sm:py-16 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-5 border-t border-white/30 pt-5 md:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:pt-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#67c7f2]">
              The SOCIIUM Journal
            </span>
            <h2
              id="journal-heading"
              className="mt-2 font-editorial text-3xl font-normal leading-[1] tracking-tight text-white sm:mt-3 sm:text-5xl lg:text-6xl"
            >
              Ideas worth building on.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 sm:gap-4">
            <p className="text-xs leading-relaxed text-[#b0bac5] sm:text-sm lg:text-base">
              Original frameworks on podcast strategy, doctor thought leadership,
              AI filmmaking, software engineering, and connected business systems.
            </p>
            <a
              href="https://sociium.in/insights"
              target="_blank"
              rel="noopener noreferrer"
              className="app-tap inline-flex min-h-[44px] items-center gap-2 border-b border-white/40 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:border-[#67c7f2] hover:text-[#67c7f2]"
            >
              Visit full archive on sociium.in
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Interactive Journal Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter journal stories"
          className="-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:px-0 lg:mt-8"
        >
          {JOURNAL_FILTERS.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(tab)}
                className={`app-tap min-h-[44px] shrink-0 rounded-full border px-4 text-xs font-medium transition sm:text-sm ${
                  active
                    ? "border-white bg-white font-semibold text-[#030507]"
                    : "border-white/15 bg-[#0b0f14] text-[#b0bac5] hover:border-[#67c7f2]/50 hover:text-white"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Horizontal Swipeable Deck on Mobile, 2-col on Tablet, 3-col Interactive 3D Grid on Desktop */}
        <div className="-mx-4 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 no-scrollbar md:mx-0 md:mt-8 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:mt-10 lg:grid-cols-3">
          {visibleArticles.map((article, idx) => (
            <div
              key={article.slug}
              className={`journal-drift-wrap flex w-[84%] shrink-0 snap-start md:w-auto ${
                idx === 0 && visibleArticles.length > 2 ? "md:col-span-2" : ""
              }`}
            >
              <Tilt3DCard className="journal-card-anim flex w-full overflow-hidden rounded-xl border border-white/15 bg-[#070b11] hover:border-[#67c7f2]/60 md:rounded-none">
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="app-tap flex h-full w-full flex-col text-left"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0b0f14]">
                    <img
                      src={article.cover}
                      alt={article.coverAlt}
                      width={1536}
                      height={1024}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b11]/80 via-transparent to-transparent"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 lg:p-6">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#67c7f2]">
                        {article.issueNumber} · {article.category} · {article.readTime}
                      </span>
                      <h3 className="mt-2 font-editorial text-lg font-normal leading-snug text-white sm:mt-3 sm:text-xl lg:text-2xl">
                        {article.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#b0bac5] sm:mt-2.5 sm:text-sm">
                        {article.excerpt}
                      </p>
                    </div>

                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-white group-hover:text-[#67c7f2] sm:mt-5">
                      Read story
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </Tilt3DCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
