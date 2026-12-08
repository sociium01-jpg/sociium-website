import { ArrowUpRight } from "lucide-react";
import { JOURNAL_ARTICLES, type JournalArticle } from "../data/journalData";

interface JournalSectionProps {
  onSelectArticle: (article: JournalArticle) => void;
}

export function JournalSection({ onSelectArticle }: JournalSectionProps) {
  return (
    <section
      id="journal"
      aria-labelledby="journal-heading"
      className="border-t border-white/15 bg-[#030507] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-end gap-8 border-t border-white/30 pt-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#67c7f2]">
              The SOCIIUM Journal
            </span>
            <h2
              id="journal-heading"
              className="mt-3 font-editorial text-4xl font-normal leading-[0.98] tracking-tight text-white sm:text-6xl"
            >
              Ideas worth building on.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4">
            <p className="text-base leading-relaxed text-[#b0bac5]">
              Original frameworks on podcast strategy, doctor thought leadership,
              AI filmmaking, software engineering, and connected business systems.
            </p>
            <a
              href="https://sociium.in/insights"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 border-b border-white/40 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:border-[#67c7f2] hover:text-[#67c7f2]"
            >
              Visit full archive on sociium.in
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 3-Column Editorial Grid matching sociium.in's .home-blog-grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {JOURNAL_ARTICLES.map((article, idx) => (
            <button
              key={article.slug}
              type="button"
              onClick={() => onSelectArticle(article)}
              className={`group flex flex-col overflow-hidden border border-white/15 bg-[#070b11] text-left transition duration-300 hover:-translate-y-1 hover:border-[#67c7f2]/60 ${
                idx === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0b0f14]">
                <img
                  src={article.cover}
                  alt={article.coverAlt}
                  loading="lazy"
                  width={1536}
                  height={1024}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b11]/80 via-transparent to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#67c7f2]">
                    {article.issueNumber} · {article.category} · {article.readTime}
                  </span>
                  <h3 className="mt-3 font-editorial text-xl font-normal leading-snug text-white sm:text-2xl">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#b0bac5]">
                    {article.excerpt}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-white group-hover:text-[#67c7f2]">
                  Read story
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
