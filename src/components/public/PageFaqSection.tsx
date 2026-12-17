import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface PageFaqItem {
  question: string;
  answer: string;
}

export function PageFaqSection({
  title = 'Frequently Asked Questions',
  subtitle,
  items,
}: {
  title?: string;
  subtitle?: string;
  items: PageFaqItem[];
}): JSX.Element {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">{subtitle}</p>
        )}
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.question}
              className={`overflow-hidden rounded-2xl border transition-all ${
                isOpen
                  ? 'border-[#00674F]/50 bg-[var(--bg-surface)] shadow-[0_14px_34px_rgba(5,35,28,0.08)]'
                  : 'border-[var(--border-color)] bg-[var(--bg-surface)] hover:border-[#00674F]/40'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-bold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]/50"
              >
                <span>{item.question}</span>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                    isOpen
                      ? 'bg-[#00674F] text-white'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </span>
              </button>
              {isOpen && (
                <div className="border-t border-[var(--border-color)]/60 bg-[var(--bg-subtle)]/50 px-6 py-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
