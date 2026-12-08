import { useEffect, useRef } from "react";
import { X, ArrowRight } from "lucide-react";
import type { JournalArticle } from "../data/journalData";
import type { ServiceInterest } from "../data/sociiumData";

interface ArticleModalProps {
  article: JournalArticle | null;
  onClose: () => void;
  onSelectInquiry: (interest: ServiceInterest) => void;
}

export function ArticleModal({
  article,
  onClose,
  onSelectInquiry,
}: ArticleModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!article) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      prevFocus?.focus();
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#030507]/90 p-3 backdrop-blur-md sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#0b0f14] shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-white/15 px-5 py-4 sm:px-7">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#67c7f2]">
            {article.issueNumber} · {article.category} · {article.readTime}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          <div className="mb-6 overflow-hidden rounded-xl border border-white/15">
            <img
              src={article.cover}
              alt={article.coverAlt}
              width={1536}
              height={1024}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <h2 className="font-editorial text-2xl font-medium leading-tight text-white sm:text-4xl">
            {article.title}
          </h2>
          <p className="mt-5 border-l-2 border-[#149bdd] pl-4 font-editorial text-lg leading-relaxed text-white/90">
            {article.intro}
          </p>

          <div className="mt-8 space-y-8">
            {article.chapters.map((chapter) => (
              <section key={chapter.heading} className="border-t border-white/15 pt-6">
                <h3 className="font-editorial text-xl font-medium text-white sm:text-2xl">
                  {chapter.heading}
                </h3>
                <div className="mt-3 space-y-3 text-base leading-relaxed text-[#c6d0db]">
                  {chapter.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/15 bg-[#121821] p-5">
            <div>
              <p className="font-display text-sm font-semibold text-white">
                Want to build a system around this topic?
              </p>
              <p className="text-sm text-[#b0bac5]">
                Talk with SOCIIUM about podcasts, doctor reels, or web engineering.
              </p>
            </div>
            <button
              type="button"
              data-text="Start a conversation"
              onClick={() => {
                onClose();
                onSelectInquiry("Clinical Coffee Podcast (Guest / Hospital)");
              }}
              className="btn-slide btn-slide-cyan min-h-[44px] px-6 text-sm"
            >
              <span className="btn-slide-label">
                Start a conversation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
