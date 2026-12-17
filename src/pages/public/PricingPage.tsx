import { useQuery } from '@tanstack/react-query';
import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchPublicCurrencies, fetchPublicStats } from '../../services/api';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { SandboxQuoteEstimator } from '../../components/public/SandboxQuoteEstimator';
import { PageFaqSection } from '../../components/public/PageFaqSection';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Badge, Button, Card, DataTable, Skeleton, TableColumn } from '../../components/ui';
import type { PublicCurrency } from '../../services/api';

const pricingFaqs = [
  {
    question: 'Are there monthly platform subscription fees or setup charges?',
    answer:
      'No monthly platform charge is configured in CREXENA. Standard settlement fees apply per settled payment order according to the configured platform fee percentage in PostgreSQL.',
  },
  {
    question: 'How are outgoing payout fees calculated?',
    answer:
      'Each payout-enabled currency in PostgreSQL specifies a fixed payout fee (payout_fee_fixed) and minimum payout amount (min_payout_amount), deducted cleanly in the double-entry ledger upon payout submission.',
  },
  {
    question: 'Can enterprise accounts negotiate custom fee percentages?',
    answer:
      'Custom enterprise pricing and volume schedules are configurable per deployment and subject to confirmation with our onboarding team via the Contact page.',
  },
  {
    question: 'Do sandbox tests incur any gateway fees?',
    answer:
      'No. SANDBOX mode uses simulated provider flows and isolated sandbox ledger accounts strictly for testing.',
  },
];

export function PricingPage(): JSX.Element {
  const statsQuery = useQuery({
    queryKey: ['public-stats-pricing'],
    queryFn: fetchPublicStats,
  });

  const currenciesQuery = useQuery({
    queryKey: ['public-currencies-pricing'],
    queryFn: () => fetchPublicCurrencies(),
  });

  const stats = statsQuery.data;
  const defaultFeePct = stats
    ? Number.parseFloat(stats.defaultPlatformFeePercent).toFixed(2)
    : '0.50';
  const feeNumeric = Number.parseFloat(defaultFeePct);
  const currencies = currenciesQuery.data ?? [];

  const limitColumns: TableColumn<PublicCurrency>[] = [
    {
      key: 'asset',
      header: 'Asset (Network)',
      render: (r) => (
        <div>
          <span className="font-extrabold text-[var(--text-primary)]">{r.assetCode}</span>
          <span className="ml-2 text-xs text-[var(--text-muted)]">{r.network.code}</span>
        </div>
      ),
    },
    {
      key: 'txFee',
      header: 'Platform Fee %',
      render: (r) => (
        <span className="font-bold text-[#19B77A]">
          {Number.parseFloat(r.platformFeePercent).toFixed(2)}%
        </span>
      ),
    },
    {
      key: 'payLimits',
      header: 'Payment Min / Max',
      render: (r) => (
        <span className="text-xs">
          {Number.parseFloat(r.minPaymentAmount).toString()} –{' '}
          {Number.parseFloat(r.maxPaymentAmount).toLocaleString('en-US')} {r.symbol}
        </span>
      ),
    },
    {
      key: 'payoutFee',
      header: 'Fixed Payout Fee',
      render: (r) => (
        <span className="text-xs font-semibold">
          {r.isPayoutEnabled
            ? `${Number.parseFloat(r.payoutFeeFixed).toString()} ${r.symbol} (min ${Number.parseFloat(r.minPayoutAmount).toString()})`
            : 'Payouts Disabled'}
        </span>
      ),
    },
  ];

  return (
    <div>
      <PageSeo
        title="Pricing — Transparent Gateway Settlement & Payout Fees"
        description="Inspect CREXENA live configured transaction fees, per-asset fixed payout fees, min/max payment limits, fee calculation examples, and interactive pricing calculator."
        path="/pricing"
      />

      <PageHeroBanner
        badge="Configured Gateway Pricing"
        title={`Transparent ${defaultFeePct}% Settlement Fee — Live From PostgreSQL`}
        description="Start building in SANDBOX mode at zero cost. Live transaction fee percentages, fixed payout fees, and per-asset payment limits below are read directly from active backend configuration."
        primaryCtaLabel="Get Started"
        primaryCtaTo="/auth/register"
        secondaryCtaLabel="Contact Enterprise Team"
        secondaryCtaTo="/contact"
        visual={
          <div className="rounded-2xl border border-white/15 bg-[#05231C] p-6 text-white shadow-[0_24px_60px_-24px_rgba(5,35,28,0.45)]">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#94DFC2]">
                Per $1,000 Settlement Split
              </span>
              <span className="rounded-full bg-[#19B77A]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#19B77A]">
                NO MONTHLY FEE
              </span>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-[#D6EEE5]">Credited to Merchant</span>
                <span className="font-extrabold text-[#19B77A]">
                  ${(1000 - (1000 * feeNumeric) / 100).toFixed(2)} USD
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[99%] rounded-full bg-gradient-to-r from-[#00674F] to-[#19B77A]" />
              </div>
              <div className="flex justify-between text-[11px] text-[#94DFC2]">
                <span>Gateway Rate: {defaultFeePct}%</span>
                <span>Fixed Payout Fees Configured Per Asset</span>
              </div>
            </div>
          </div>
        }
      />

      {/* 1. Pricing Overview Cards */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card
            title="Sandbox Testing"
            subtitle="Engineering & QA verification"
            action={<Badge variant="sandbox">FREE</Badge>}
            className="flex h-full flex-col"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="text-3xl font-extrabold text-[var(--text-primary)]">$0 / mo</div>
                <ul className="mt-5 space-y-2.5 border-t border-[var(--border-color)] pt-4 text-xs text-[var(--text-secondary)]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#19B77A]" /> Isolated SANDBOX ledger accounts
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#19B77A]" /> Live currency &amp; rate feed access
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#19B77A]" /> Simulated blockchain verification flows
                  </li>
                </ul>
              </div>
              <Link to="/docs/sandbox" className="mt-6 block">
                <Button variant="outline" className="w-full">
                  Explore Sandbox Mode
                </Button>
              </Link>
            </div>
          </Card>

          <Card
            title="Standard Settlement"
            subtitle="Configured default platform rate"
            action={<Badge variant="success">{defaultFeePct}% RECOMMENDED</Badge>}
            className="flex h-full flex-col border-[#00674F] ring-2 ring-[#00674F]/20 shadow-[0_24px_54px_-24px_rgba(0,103,79,0.38)]"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="text-3xl font-extrabold text-[var(--brand-text)]">
                  {defaultFeePct}% / settled tx
                </div>
                <ul className="mt-5 space-y-2.5 border-t border-[var(--border-color)] pt-4 text-xs text-[var(--text-secondary)]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#19B77A]" /> All {stats?.supportedCurrencies ?? 14} network-scoped currencies
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#19B77A]" /> Double-entry DEBIT/CREDIT ledger postings
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#19B77A]" /> Invoices, links, buttons, widgets &amp; POS
                  </li>
                </ul>
              </div>
              <Link to="/auth/register" className="mt-6 block">
                <Button variant="primary" className="w-full">
                  Get Started
                </Button>
              </Link>
            </div>
          </Card>

          <Card
            title="Custom Enterprise"
            subtitle="Configurable volume schedule"
            action={<Badge variant="info">CONFIGURABLE</Badge>}
            className="flex h-full flex-col"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="text-3xl font-extrabold text-[var(--text-primary)]">Custom Quote</div>
                <ul className="mt-5 space-y-2.5 border-t border-[var(--border-color)] pt-4 text-xs text-[var(--text-secondary)]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#19B77A]" /> Per-currency fee overrides (subject to review)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#19B77A]" /> Custom maker-checker payout thresholds
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#19B77A]" /> Dedicated onboarding &amp; KYC coordination
                  </li>
                </ul>
              </div>
              <Link to="/contact" className="mt-6 block">
                <Button variant="navy" className="w-full">
                  Request Pricing Confirmation
                </Button>
              </Link>
            </div>
          </Card>
        </div>

        {/* 2. Fee Calculation Examples */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card
            title="Transaction Fee Calculation Example"
            subtitle={`Illustrative settlement at configured ${defaultFeePct}% platform fee`}
          >
            <div className="space-y-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-4 text-xs text-[var(--text-secondary)]">
              <div className="flex justify-between border-b border-[var(--border-color)] pb-2.5">
                <span>Customer Invoice Total</span>
                <strong className="text-[var(--text-primary)]">$1,000.00 USD (1,000 USDT_TRC20)</strong>
              </div>
              <div className="flex justify-between border-b border-[var(--border-color)] pb-2.5">
                <span>Platform Settlement Fee ({defaultFeePct}%)</span>
                <strong className="text-[var(--text-primary)]">
                  ${((1000 * feeNumeric) / 100).toFixed(2)} USD ({((1000 * feeNumeric) / 100).toFixed(2)} USDT)
                </strong>
              </div>
              <div className="flex justify-between pt-1">
                <span>Net Credited to MERCHANT_AVAILABLE</span>
                <strong className="text-[var(--brand-text)]">
                  ${(1000 - (1000 * feeNumeric) / 100).toFixed(2)} USD (
                  {(1000 - (1000 * feeNumeric) / 100).toFixed(2)} USDT)
                </strong>
              </div>
            </div>
          </Card>

          <Card
            title="Sandbox vs Production Mode"
            subtitle="Clear separation of testing and live settlement"
          >
            <div className="space-y-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5">
                <strong className="text-[var(--text-primary)]">SANDBOX Mode:</strong> Current default
                gateway mode (<code className="font-bold">{stats?.gatewayMode ?? 'SANDBOX'}</code>).
                Uses simulated feeds with no real financial charges.
              </div>
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5">
                <strong className="text-[var(--text-primary)]">Production (LIVE) Mode:</strong>{' '}
                Requires completed merchant KYC and verified encrypted provider credentials.
                Network miner/gas fees on outgoing payouts depend on the configured fixed payout fee
                per asset.
              </div>
            </div>
          </Card>
        </div>

        {/* 3. Live Pricing Calculator */}
        <div className="mt-12">
          <SandboxQuoteEstimator />
        </div>

        {/* 4. Configured Limits & Payout Fees Table */}
        <div className="mt-12">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
                Supported Payment Currencies, Limits &amp; Payout Fees
              </h2>
            </div>
            <Link to="/currencies" className="text-xs font-bold text-[var(--brand-text)] hover:underline">
              Open Full Currency Directory →
            </Link>
          </div>

          {currenciesQuery.isLoading ? (
            <Skeleton className="h-40 w-full" />
          ) : (
            <DataTable
              columns={limitColumns}
              data={currencies}
              keyExtractor={(r) => r.id}
            />
          )}
        </div>
      </section>

      <PageFaqSection
        title="Pricing &amp; Fees FAQ"
        subtitle="Answers based on active CREXENA PostgreSQL fee and limit configuration."
        items={pricingFaqs}
      />

      <PublicCtaBand />
    </div>
  );
}
