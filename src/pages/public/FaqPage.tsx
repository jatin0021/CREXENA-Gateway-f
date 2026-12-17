import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Input } from '../../components/ui';
import { faqEntries, FaqEntry } from '../../data/publicContent';

const faqCategories: Array<'All' | FaqEntry['category']> = [
  'All',
  'General',
  'Payments & Networks',
  'Security & Compliance',
  'Developers & API',
];

export function FaqPage(): JSX.Element {
  const [category, setCategory] = useState<'All' | FaqEntry['category']>('All');
  const [search, setSearch] = useState('');
  const [openId, setOpenId] = useState<string>(faqEntries[0].id);

  const filtered = faqEntries.filter((entry) => {
    const matchCategory = category === 'All' || entry.category === category;
    const term = search.trim().toLowerCase();
    const matchSearch =
      !term ||
      entry.question.toLowerCase().includes(term) ||
      entry.answer.toLowerCase().includes(term);
    return matchCategory && matchSearch;
  });

  return (
    <div>
      <PageSeo
        title="Frequently Asked Questions — Networks, Ledger & API"
        description="Find answers about CREXENA SANDBOX vs LIVE modes, multi-network token isolation, double-entry ledger safety, webhooks, and payouts."
        path="/faq"
      />
      <PageHeroBanner
        badge="Knowledge Base"
        title="Frequently Asked Questions"
        description="Answers covering CREXENA sandbox mode, multi-network asset isolation, double-entry accounting, webhooks, and payouts."
        primaryCtaLabel="Contact Support"
        primaryCtaTo="/contact"
        secondaryCtaLabel="Read API Docs"
        secondaryCtaTo="/docs"
      />

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-[0_12px_30px_-20px_rgba(5,35,28,0.18)]">
          <Input
            label="Search Questions"
            placeholder="Filter by keyword (e.g. sandbox, TRC20, webhook, 2FA)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            {faqCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                  category === cat
                    ? 'bg-[#00674F] text-white shadow-sm'
                    : 'border border-[var(--border-color)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[#00674F]/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-muted)]">
              No FAQ entries match your filter.
            </div>
          ) : (
            filtered.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-2xl border transition-all ${
                    isOpen
                      ? 'border-[#00674F]/45 bg-[var(--bg-surface)] shadow-[0_14px_30px_-20px_rgba(0,103,79,0.28)]'
                      : 'border-[var(--border-color)] bg-[var(--bg-surface)] hover:border-[#00674F]/30'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-bold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <span>{item.question}</span>
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? 'bg-[#00674F] text-white'
                          : 'bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-[var(--border-color)] bg-[var(--bg-subtle)] px-6 py-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </section>

      <PublicCtaBand />
    </div>
  );
}
