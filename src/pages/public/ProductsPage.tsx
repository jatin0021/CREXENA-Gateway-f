import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  FileText,
  HeartHandshake,
  LayoutGrid,
  Link2,
  MousePointerClick,
  Repeat,
  Send,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Badge, Button, Card } from '../../components/ui';
import { productCatalog, ProductCatalogItem } from '../../data/publicContent';

const productIconMap: Record<string, JSX.Element> = {
  'accept-crypto': <Wallet className="h-5 w-5" />,
  'payment-links': <Link2 className="h-5 w-5" />,
  invoices: <FileText className="h-5 w-5" />,
  'payment-buttons': <MousePointerClick className="h-5 w-5" />,
  'payment-widgets': <LayoutGrid className="h-5 w-5" />,
  subscriptions: <Repeat className="h-5 w-5" />,
  'mass-payouts': <Send className="h-5 w-5" />,
  donations: <HeartHandshake className="h-5 w-5" />,
  pos: <Smartphone className="h-5 w-5" />,
  'crypto-api': <Code2 className="h-5 w-5" />,
};

const categories: Array<'All' | ProductCatalogItem['category']> = [
  'All',
  'Checkout',
  'Billing',
  'Treasury',
  'Developer',
];

export function ProductsPage(): JSX.Element {
  const [selectedCategory, setSelectedCategory] =
    useState<'All' | ProductCatalogItem['category']>('All');

  const filtered =
    selectedCategory === 'All'
      ? productCatalog
      : productCatalog.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <PageSeo
        title="Products — Cryptocurrency Payment Gateway Suite"
        description="Explore all CREXENA cryptocurrency payment products: hosted checkout, Payment Links, Invoices, HTML Buttons, Widgets, Subscriptions, Mass Payouts, Donations, and POS."
        path="/products"
      />

      <PageHeroBanner
        badge="CREXENA Product Suite"
        title="Modular Cryptocurrency Payment Infrastructure"
        description="Every checkout tool, recurring billing workflow, and mass payout engine shares one normalized PostgreSQL ledger and network-isolated currency directory."
        primaryCtaLabel="Get Started"
        primaryCtaTo="/auth/register"
        secondaryCtaLabel="View Supported Currencies"
        secondaryCtaTo="/currencies"
        visual={
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#05231C] p-6 text-white shadow-[0_24px_60px_-24px_rgba(5,35,28,0.45)]">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#94DFC2]">
                Shared Core Ledger
              </span>
              <span className="rounded-full bg-[#00674F]/60 px-2.5 py-0.5 text-[10px] font-bold text-[#94DFC2]">
                10 MODULES
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { label: 'Checkout', count: '5 Tools', desc: 'Hosted, Links, Buttons, Widgets, POS' },
                { label: 'Billing', count: '2 Engines', desc: 'Invoices & Recurring Plans' },
                { label: 'Treasury', count: '2 Flows', desc: 'Mass Payouts & Donations' },
                { label: 'Developer', count: 'REST + HMΑC', desc: 'Idempotent API & Webhooks' },
              ].map((block) => (
                <div
                  key={block.label}
                  className="rounded-xl border border-white/10 bg-[#0A3027] p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-white">{block.label}</span>
                    <span className="text-[10px] font-bold text-[#19B77A]">{block.count}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#D6EEE5]">{block.desc}</p>
                </div>
              ))}
            </div>
          </div>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-5 py-4 shadow-[0_12px_30px_-20px_rgba(5,35,28,0.18)]">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#00674F] text-white shadow-sm'
                    : 'border border-[var(--border-color)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[#00674F]/50 hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="rounded-full bg-[var(--bg-subtle)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-muted)]">
            Showing {filtered.length} of {productCatalog.length} products
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <Card
              key={product.id}
              className="flex h-full flex-col transition-all duration-200 hover:-translate-y-1 hover:border-[#00674F]/50 hover:shadow-[0_24px_45px_-28px_rgba(0,103,79,0.3)]"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#00674F]/10 text-[var(--brand-text)] dark:bg-[#19B77A]/15">
                      {productIconMap[product.id] ?? <Wallet className="h-5 w-5" />}
                    </div>
                    <Badge variant="info">{product.category}</Badge>
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-[var(--text-primary)]">
                    {product.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {product.summary}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-[var(--border-color)] pt-3.5 text-xs">
                    {product.highlights.map((hl) => (
                      <li key={hl} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                        <span className="text-[var(--text-secondary)]">{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6">
                  <Link to={product.route}>
                    <Button
                      variant="primary"
                      size="sm"
                      className="w-full"
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                    >
                      Open {product.title}
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <PublicCtaBand />
    </div>
  );
}
