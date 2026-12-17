import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import { fetchPublicCurrencies, PublicCurrency } from '../../services/api';
import { CryptoLogo } from '../../components/public/CryptoLogo';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PageFaqSection } from '../../components/public/PageFaqSection';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Badge, Button, Card, ErrorState, Skeleton } from '../../components/ui';

interface NetworkGroup {
  code: string;
  name: string;
  requiredConfirmations: number;
  isTestnetSupported: boolean;
  assets: PublicCurrency[];
}

const networkNotes: Record<string, { type: string; warning: string; selection: string }> = {
  BTC: {
    type: 'UTXO Native Chain',
    selection: 'Suitable for high-value settlements where Bitcoin finality is preferred.',
    warning: 'Requires 2 block confirmations; on-chain confirmation times depend on mempool fee rates.',
  },
  ETH: {
    type: 'EVM Layer-1 (Native ETH + ERC20)',
    selection: 'Widely supported across enterprise wallets and ERC20 stablecoins.',
    warning: 'Gas fees affect payout economics; do not mix ERC20 transfers with TRC20 or Polygon addresses.',
  },
  TRX: {
    type: 'Tron (Native TRX + TRC20)',
    selection: 'Frequently chosen for stablecoin USDT_TRC20 checkouts and payouts.',
    warning: 'Tron addresses begin with "T"; sending TRC20 assets to an EVM 0x address causes irreversible loss.',
  },
  SOL: {
    type: 'Solana (Native SOL + SPL)',
    selection: 'Fast block finality for low-ticket digital goods and SPL stablecoin checkouts.',
    warning: 'Requires 32 confirmations (slot finality) and base58 Solana addresses.',
  },
  MATIC: {
    type: 'Polygon PoS (EVM)',
    selection: 'EVM-compatible network suited for lower-fee POL and USDT_POLYGON transfers.',
    warning: 'Verify the payer selects Polygon PoS rather than Ethereum Mainnet when sending USDT_POLYGON.',
  },
  LTC: {
    type: 'UTXO Native Chain',
    selection: 'Low fixed payout fee UTXO option for direct peer settlements.',
    warning: 'Requires 6 confirmations; supports ltc1, L, M, and 3 address prefixes.',
  },
  XRP: {
    type: 'XRP Ledger',
    selection: 'Single-confirmation ledger settlement for XRP payments and payouts.',
    warning: 'Ensure exact XRP Ledger address format (starting with "r") and required destination tags where applicable.',
  },
  DOGE: {
    type: 'UTXO Native Chain',
    selection: 'Community and micro-commerce payments using native DOGE.',
    warning: 'Requires 6 confirmations; only send native DOGE to Dogecoin network addresses.',
  },
};

const networkFaqs = [
  {
    question: 'Why does CREXENA isolate the same stablecoin across different networks?',
    answer:
      'USDT on Ethereum (USDT_ERC20), Tron (USDT_TRC20), Solana (USDT_SOL), and Polygon (USDT_POLYGON) exist on incompatible blockchains with different smart contracts, address formats, and confirmation models. Isolating them prevents address collisions and accounting errors.',
  },
  {
    question: 'Are all payment-accepted networks also enabled for payouts?',
    answer:
      'Payout availability is configured per currency record via the is_payout_enabled flag in PostgreSQL along with minimum payout amounts and fixed payout fees. Always inspect both Acceptance and Payout status for each asset.',
  },
  {
    question: 'How do confirmation thresholds affect payment settlement?',
    answer:
      'A transaction moves from CONFIRMING to CONFIRMED only once its observed blockchain confirmations reach the network’s configured required_confirmations threshold and passes duplicate transaction hash checks.',
  },
];

export function SupportedNetworksPage(): JSX.Element {
  const currenciesQuery = useQuery({
    queryKey: ['public-currencies-networks'],
    queryFn: () => fetchPublicCurrencies(),
  });

  const groupedNetworks: NetworkGroup[] = [];
  const map = new Map<string, NetworkGroup>();
  for (const c of currenciesQuery.data ?? []) {
    let entry = map.get(c.network.code);
    if (!entry) {
      entry = {
        code: c.network.code,
        name: c.network.name,
        requiredConfirmations: c.network.requiredConfirmations,
        isTestnetSupported: c.network.isTestnetSupported,
        assets: [],
      };
      map.set(c.network.code, entry);
      groupedNetworks.push(entry);
    }
    entry.assets.push(c);
  }

  return (
    <div>
      <PageSeo
        title="Supported Blockchain Networks & Confirmation Rules"
        description="Explore the 8 blockchain networks configured in CREXENA PostgreSQL, confirmation thresholds, acceptance vs payout availability, and cross-chain safety warnings."
        path="/currencies/networks"
      />

      <PageHeroBanner
        badge="Blockchain Infrastructure"
        title="Supported Blockchain Networks & Settlement Rules"
        description="Inspect every blockchain network configured in CREXENA, including required block confirmations, active assets, acceptance vs payout availability, and network-isolation safeguards."
        primaryCtaLabel="View All Supported Currencies"
        primaryCtaTo="/currencies"
        secondaryCtaLabel="Test Quote Estimator"
        secondaryCtaTo="/accept-crypto"
        visual={
          <div className="rounded-2xl border border-white/15 bg-[#05231C] p-6 text-white shadow-[0_24px_60px_-24px_rgba(5,35,28,0.45)]">
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#94DFC2]">
              Network-Isolation Guardrails
            </div>
            <div className="mt-4 space-y-2.5 text-xs">
              {[
                { net: 'UTXO Chains', label: 'BTC · LTC · DOGE' },
                { net: 'EVM Networks', label: 'ETH (ERC20) · MATIC' },
                { net: 'High-Throughput', label: 'TRX (TRC20) · SOL · XRP' },
              ].map((row) => (
                <div
                  key={row.net}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0A3027] px-4 py-2.5"
                >
                  <span className="font-bold text-white">{row.net}</span>
                  <span className="font-semibold text-[#19B77A]">{row.label}</span>
                </div>
              ))}
            </div>
          </div>
        }
      />

      {/* Live Network Matrix */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {groupedNetworks.length || 8} Configured Blockchain Networks
            </h2>
          </div>
          <Link to="/currencies">
            <Button variant="outline" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
              Filter All Currencies
            </Button>
          </Link>
        </div>

        {currenciesQuery.isLoading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Skeleton className="h-56 w-full" />
            <Skeleton className="h-56 w-full" />
          </div>
        ) : currenciesQuery.isError ? (
          <ErrorState
            title="Unable to load blockchain networks from PostgreSQL"
            onRetry={() => void currenciesQuery.refetch()}
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {groupedNetworks.map((net) => {
              const meta = networkNotes[net.code] ?? {
                type: 'Configured Blockchain Network',
                selection: 'Configured in the active CREXENA PostgreSQL network table.',
                warning: 'Always verify the payer matches the exact network before broadcasting.',
              };
              const payoutCount = net.assets.filter((a) => a.isPayoutEnabled).length;
              return (
                <Card
                  key={net.code}
                  title={
                    <span className="inline-flex items-center gap-2.5">
                      <CryptoLogo symbol={net.code} name={net.name} size={28} />
                      <span>{`${net.name} (${net.code})`}</span>
                    </span>
                  }
                  subtitle={meta.type}
                  action={
                    <Badge variant="info">
                      {net.requiredConfirmations}{' '}
                      {net.requiredConfirmations === 1 ? 'Confirmation' : 'Confirmations'}
                    </Badge>
                  }
                >
                  <div className="space-y-4 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="success">
                        Acceptance: {net.assets.length}{' '}
                        {net.assets.length === 1 ? 'Asset' : 'Assets'}
                      </Badge>
                      <Badge variant={payoutCount > 0 ? 'info' : 'neutral'}>
                        Payouts: {payoutCount}/{net.assets.length} Enabled
                      </Badge>
                      <Badge variant={net.isTestnetSupported ? 'sandbox' : 'neutral'}>
                        {net.isTestnetSupported ? 'Sandbox / Testnet Ready' : 'Mainnet Feed'}
                      </Badge>
                    </div>

                    <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-4">
                      <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        Active Assets on {net.code}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {net.assets.map((a) => (
                          <span
                            key={a.id}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1.5 font-bold text-[var(--text-primary)] shadow-sm"
                          >
                            <span>{a.assetCode}</span>
                            <span className="text-[10px] font-medium text-[var(--text-muted)]">
                              ({a.isPayoutEnabled ? 'Pay + Payout' : 'Pay Only'})
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="leading-relaxed text-[var(--text-secondary)]">
                      <strong className="text-[var(--text-primary)]">Selection note:</strong>{' '}
                      {meta.selection}
                    </p>

                    <div className="flex items-start gap-2.5 rounded-xl border border-[#D97706]/40 bg-[var(--warning-bg)] p-3.5 text-[var(--warning-text)]">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{meta.warning}</span>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      {/* Network Architecture & Confirmation Concepts */}
      <section className="bg-[#05231C] px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#19B77A]/20 text-[#94DFC2]">
              <Layers className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
              Network-Specific Handling
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#D6EEE5]">
              Each network stores its own address validation regex, decimal precision, block explorer
              URLs, and confirmation requirements in PostgreSQL. Token contracts are bound directly
              to their network record.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#19B77A]/20 text-[#94DFC2]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
              Confirmation Thresholds
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#D6EEE5]">
              Unconfirmed mempool transactions remain in <code className="font-bold text-[#94DFC2]">CONFIRMING</code>{' '}
              status until reaching <code className="font-bold text-[#94DFC2]">required_confirmations</code>,
              protecting merchants against chain reorganizations and double-spends.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#19B77A]/20 text-[#94DFC2]">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
              Acceptance vs Payouts
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#D6EEE5]">
              Payment acceptance credits double-entry merchant balances after settlement, whereas
              outgoing payouts validate destination addresses, enforce minimum payout limits, and
              deduct network-specific fixed payout fees.
            </p>
          </div>
        </div>
      </section>

      <PageFaqSection
        title="Blockchain Network FAQ"
        subtitle="Key considerations when choosing networks for customer checkouts and treasury payouts."
        items={networkFaqs}
      />

      <PublicCtaBand />
    </div>
  );
}
