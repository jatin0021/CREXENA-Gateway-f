import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { fetchPublicCurrencies, PublicCurrency } from '../../services/api';
import { CryptoLogo } from '../../components/public/CryptoLogo';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PageFaqSection } from '../../components/public/PageFaqSection';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Badge, Button, DataTable, ErrorState, Input, Skeleton, TableColumn } from '../../components/ui';

const networkFilters = ['ALL', 'BTC', 'ETH', 'TRX', 'SOL', 'MATIC', 'LTC', 'XRP', 'DOGE'];

const currencyFaqs = [
  {
    question: 'Why are USDT and USDC listed multiple times with different asset codes?',
    answer:
      'CREXENA binds every token to a specific blockchain network record in PostgreSQL (for example USDT_ERC20 on Ethereum vs USDT_TRC20 on Tron vs USDT_SOL on Solana). This ensures payers send funds on the intended network.',
  },
  {
    question: 'Does payment acceptance automatically mean payouts are enabled for that asset?',
    answer:
      'Not necessarily. Each currency row independently tracks payment acceptance and payout eligibility (isPayoutEnabled), along with minimum payment, maximum payment, minimum payout, and fixed payout fee fields.',
  },
  {
    question: 'Where do the displayed USD rates and limits come from?',
    answer:
      'All rows on this page are queried live from GET /api/v1/public/currencies backed by PostgreSQL currency and exchange_rates tables.',
  },
];

export function CurrenciesPage(): JSX.Element {
  const [networkFilter, setNetworkFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [payoutOnly, setPayoutOnly] = useState(false);

  const currenciesQuery = useQuery({
    queryKey: ['public-currencies-directory', networkFilter, search, payoutOnly],
    queryFn: () =>
      fetchPublicCurrencies({
        network: networkFilter,
        search: search.trim() || undefined,
        payoutEnabled: payoutOnly ? true : undefined,
      }),
  });

  const columns: TableColumn<PublicCurrency>[] = [
    {
      key: 'asset',
      header: 'Currency & Symbol',
      render: (r) => (
        <div className="flex items-center gap-3">
          <CryptoLogo symbol={r.symbol} name={r.name} size={34} />
          <div>
            <div className="font-extrabold text-[var(--text-primary)]">
              {r.name} <span className="text-[var(--brand-text)]">({r.symbol})</span>
            </div>
            <div className="text-[11px] font-semibold text-[var(--text-muted)]">
              Asset Code: {r.assetCode}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'network',
      header: 'Supported Network',
      render: (r) => (
        <div>
          <Badge variant="info">{r.network.name}</Badge>
          <div className="mt-1 text-[11px] text-[var(--text-muted)]">
            {r.network.requiredConfirmations}{' '}
            {r.network.requiredConfirmations === 1 ? 'conf' : 'confs'} required
          </div>
        </div>
      ),
    },
    {
      key: 'acceptance',
      header: 'Payment Acceptance',
      render: (r) => (
        <div>
          <Badge variant="success">ACCEPTANCE READY</Badge>
          <div className="mt-1 text-[11px] text-[var(--text-muted)]">
            Min {Number.parseFloat(r.minPaymentAmount).toString()} {r.symbol}
          </div>
        </div>
      ),
    },
    {
      key: 'payout',
      header: 'Payout Availability',
      render: (r) => (
        <div>
          <Badge variant={r.isPayoutEnabled ? 'info' : 'neutral'}>
            {r.isPayoutEnabled ? 'PAYOUT ENABLED' : 'ACCEPTANCE ONLY'}
          </Badge>
          <div className="mt-1 text-[11px] text-[var(--text-muted)]">
            Fixed fee: {Number.parseFloat(r.payoutFeeFixed).toString()} {r.symbol}
          </div>
        </div>
      ),
    },
    {
      key: 'rateUsd',
      header: 'Latest USD Rate',
      align: 'right',
      render: (r) => (
        <span className="font-bold text-[#19B77A]">
          {r.rateUsd
            ? `$${Number.parseFloat(r.rateUsd).toLocaleString('en-US', {
                maximumFractionDigits: 4,
              })}`
            : 'N/A'}
        </span>
      ),
    },
  ];

  return (
    <div>
      <PageSeo
        title="Supported Cryptocurrencies — Network-Scoped Payment & Payout Assets"
        description="Browse all 14 cryptocurrencies configured in CREXENA across 8 blockchain networks, including symbols, payment acceptance, payout availability, and live USD rates."
        path="/currencies"
      />

      <PageHeroBanner
        badge="Live PostgreSQL Directory"
        title="Supported Cryptocurrencies &amp; Isolated Networks"
        description="Every cryptocurrency is bound to its exact blockchain network in PostgreSQL so payment acceptance and payout rules remain unambiguous."
        primaryCtaLabel="View Supported Networks"
        primaryCtaTo="/currencies/networks"
        secondaryCtaLabel="Calculate Pricing & Fees"
        secondaryCtaTo="/pricing"
        visual={
          <div className="rounded-2xl border border-white/15 bg-[#05231C] p-6 text-white shadow-[0_24px_60px_-24px_rgba(5,35,28,0.45)]">
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#94DFC2]">
              Database-Backed Asset Scope
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-white/10 bg-[#0A3027] p-3">
                <div className="text-xl font-extrabold text-white">8</div>
                <div className="mt-0.5 text-[10px] font-semibold uppercase text-[#D6EEE5]">Networks</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0A3027] p-3">
                <div className="text-xl font-extrabold text-[#19B77A]">14</div>
                <div className="mt-0.5 text-[10px] font-semibold uppercase text-[#D6EEE5]">Assets</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0A3027] p-3">
                <div className="text-xl font-extrabold text-white">Live</div>
                <div className="mt-0.5 text-[10px] font-semibold uppercase text-[#D6EEE5]">USD Feed</div>
              </div>
            </div>
          </div>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-[0_14px_34px_-24px_rgba(5,35,28,0.2)]">
          <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-12">
            <div className="md:col-span-6">
              <div className="relative">
                <Input
                  label="Search Currency, Symbol, or Asset Code"
                  placeholder="Search Bitcoin, USDT_TRC20, SOL..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <Search className="pointer-events-none absolute right-3 top-9 h-4 w-4 text-[var(--text-muted)]" />
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 md:col-span-6 md:justify-end">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-xs font-bold transition-colors hover:border-[#00674F]/40">
                <input
                  type="checkbox"
                  checked={payoutOnly}
                  onChange={(e) => setPayoutOnly(e.target.checked)}
                />
                <span>Payout-Enabled Assets Only</span>
              </label>
              <Link to="/currencies/networks">
                <Button variant="outline" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                  Inspect 8 Networks
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {networkFilters.map((net) => (
              <button
                key={net}
                type="button"
                onClick={() => setNetworkFilter(net)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                  networkFilter === net
                    ? 'bg-[#00674F] text-white shadow-sm'
                    : 'border border-[var(--border-color)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[#00674F]/50 hover:text-[var(--text-primary)]'
                }`}
              >
                {net}
              </button>
            ))}
          </div>
        </div>

        {currenciesQuery.isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        ) : currenciesQuery.isError ? (
          <ErrorState
            title="Failed to load currencies from PostgreSQL"
            onRetry={() => void currenciesQuery.refetch()}
          />
        ) : (
          <DataTable
            columns={columns}
            data={currenciesQuery.data ?? []}
            keyExtractor={(row) => row.id}
            emptyTitle="No matching cryptocurrencies"
            emptyDescription="Try clearing the search query or selecting ALL networks."
          />
        )}
      </section>

      <PageFaqSection
        title="Supported Currencies FAQ"
        subtitle="Details on network isolation, payout flags, and PostgreSQL rate snapshots."
        items={currencyFaqs}
      />

      <PublicCtaBand />
    </div>
  );
}
