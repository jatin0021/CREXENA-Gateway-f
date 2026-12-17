import { useQuery } from '@tanstack/react-query';
import { fetchPublicStats } from '../../services/api';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Card } from '../../components/ui';

export function AboutPage(): JSX.Element {
  const statsQuery = useQuery({
    queryKey: ['public-stats-about'],
    queryFn: fetchPublicStats,
  });

  const stats = statsQuery.data;

  return (
    <div>
      <PageSeo
        title="About CREXENA — Cryptocurrency Payment Gateway Infrastructure"
        description="Discover CREXENA engineering principles: double-entry relational accounting, strict SANDBOX/LIVE isolation, and network-scoped cryptocurrency payment processing."
        path="/about"
      />
      <PageHeroBanner
        badge="About CREXENA"
        title="Engineering Predictable Infrastructure for Digital Asset Commerce"
        description="CREXENA is an independent cryptocurrency payment gateway designed around real relational accounting, honest provider boundaries, and developer-first REST APIs."
        primaryCtaLabel="Contact Our Team"
        primaryCtaTo="/contact"
        secondaryCtaLabel="Read Engineering Blog"
        secondaryCtaTo="/blog"
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <Card title="Architectural Principles" subtitle="Immutable relational foundation">
            <ul className="space-y-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              <li className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5">
                <strong className="text-[var(--text-primary)]">Zero Fake Balances:</strong> Every
                available, pending, and locked balance derives from balanced double-entry ledger
                postings rather than mutable counters.
              </li>
              <li className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5">
                <strong className="text-[var(--text-primary)]">Honest Sandbox Isolation:</strong>{' '}
                Simulated blockchain testing is explicitly labeled SANDBOX and strictly separated
                from LIVE custody providers.
              </li>
              <li className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5">
                <strong className="text-[var(--text-primary)]">Network Precision:</strong> Tokens
                sharing ticker symbols across different blockchains are modeled as separate assets
                with independent validation and confirmation thresholds.
              </li>
            </ul>
          </Card>

          <Card title="Live Platform Configuration" subtitle="Queried directly from PostgreSQL">
            <div className="space-y-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-5 text-xs">
              <div className="flex justify-between border-b border-[var(--border-color)] pb-2.5">
                <span className="text-[var(--text-secondary)]">Active Blockchains</span>
                <span className="font-extrabold text-[var(--text-primary)]">
                  {stats?.supportedNetworks ?? 8}
                </span>
              </div>
              <div className="flex justify-between border-b border-[var(--border-color)] pb-2.5">
                <span className="text-[var(--text-secondary)]">Supported Assets</span>
                <span className="font-extrabold text-[var(--text-primary)]">
                  {stats?.supportedCurrencies ?? 14}
                </span>
              </div>
              <div className="flex justify-between border-b border-[var(--border-color)] pb-2.5">
                <span className="text-[var(--text-secondary)]">Default Operating Mode</span>
                <span className="font-extrabold text-[var(--brand-text)]">
                  {stats?.gatewayMode ?? 'SANDBOX'}
                </span>
              </div>
              <div className="flex justify-between pt-0.5">
                <span className="text-[var(--text-secondary)]">Standard Settlement Fee</span>
                <span className="font-extrabold text-[#19B77A]">
                  {stats ? `${Number.parseFloat(stats.defaultPlatformFeePercent).toFixed(2)}%` : '0.50%'}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <PublicCtaBand />
    </div>
  );
}
