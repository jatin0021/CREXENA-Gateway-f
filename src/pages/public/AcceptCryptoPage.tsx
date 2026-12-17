import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { SandboxQuoteEstimator } from '../../components/public/SandboxQuoteEstimator';
import { PageFaqSection } from '../../components/public/PageFaqSection';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Badge } from '../../components/ui';

const acceptCryptoFaqs = [
  {
    question: 'What is the difference between payment acceptance, processing, settlement, merchant balances, and payouts?',
    answer:
      'Payment acceptance presents the checkout quote and deposit address; processing monitors blockchain mempool and required network confirmations; settlement writes balanced double-entry ledger entries once confirmed; merchant balances track available, pending, and payout-locked crypto amounts; and payouts disburse available funds to verified withdrawal addresses.',
  },
  {
    question: 'Does CREXENA offer cryptocurrency trading or fiat currency exchange?',
    answer:
      'No. CREXENA is strictly a cryptocurrency payment gateway for business payment acceptance, double-entry merchant accounting, and crypto payouts.',
  },
  {
    question: 'How does CREXENA prevent double-crediting the same blockchain transfer?',
    answer:
      'The payment_transactions model enforces a composite unique constraint across (network_id, tx_hash, output_index, to_address) and verifies network confirmation counts before posting settlement.',
  },
];

const lifecycleStatuses = [
  { status: 'WAITING', variant: 'warning' as const, desc: 'Deposit address generated; awaiting inbound network transfer.' },
  { status: 'CONFIRMING', variant: 'info' as const, desc: 'Transaction detected in mempool; tracking required confirmations.' },
  { status: 'CONFIRMED', variant: 'info' as const, desc: 'Required blockchain confirmations verified without duplicate hash.' },
  { status: 'SENDING', variant: 'info' as const, desc: 'Double-entry settlement journal posting to merchant ledger.' },
  { status: 'FINISHED', variant: 'success' as const, desc: 'Funds settled to MERCHANT_AVAILABLE; webhook event dispatched.' },
  { status: 'PARTIALLY_PAID', variant: 'warning' as const, desc: 'Inbound transfer below expected amount; awaiting top-up or refund.' },
  { status: 'EXPIRED', variant: 'neutral' as const, desc: 'Payment window elapsed prior to valid confirmation.' },
  { status: 'FAILED', variant: 'danger' as const, desc: 'Network or verification rejection; logged for reconciliation.' },
  { status: 'REFUNDED', variant: 'neutral' as const, desc: 'Dedicated refund lifecycle completed and debited from ledger.' },
];

export function AcceptCryptoPage(): JSX.Element {
  return (
    <div>
      <PageSeo
        title="Accept Crypto Payments — Hosted Multi-Chain Checkout"
        description="Accept cryptocurrency payments globally with CREXENA. Historical USD exchange rate snapshots, 9 validated payment statuses, and double-entry ledger settlement."
        path="/accept-crypto"
      />

      <PageHeroBanner
        badge="Merchant Checkout"
        title="Accept Cryptocurrency Payments With Deterministic Status Tracking"
        description="Onboard rapidly in SANDBOX mode, lock historical exchange rates per checkout, and settle into network-scoped merchant ledger accounts."
        primaryCtaLabel="Get Started"
        primaryCtaTo="/auth/register"
        secondaryCtaLabel="Explore Payment API"
        secondaryCtaTo="/crypto-api"
        visual={
          <div className="rounded-2xl border border-white/15 bg-[#05231C] p-6 text-white shadow-[0_24px_60px_-24px_rgba(5,35,28,0.45)]">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#94DFC2]">
                Deterministic State Pipeline
              </span>
              <span className="rounded-full bg-[#19B77A]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#19B77A]">
                SANDBOX + LIVE
              </span>
            </div>
            <div className="mt-4 space-y-2.5">
              {[
                { state: 'WAITING', note: 'Address issued & USD rate locked' },
                { state: 'CONFIRMING', note: 'Mempool detected, tracking confirmations' },
                { state: 'FINISHED', note: 'Credited to MERCHANT_AVAILABLE + Webhook sent' },
              ].map((row, idx) => (
                <div
                  key={row.state}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0A3027] px-4 py-2.5"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#00674F] text-[10px] font-extrabold text-white">
                      {idx + 1}
                    </span>
                    <span className="text-xs font-extrabold tracking-wide text-white">{row.state}</span>
                  </div>
                  <span className="text-[11px] text-[#D6EEE5]">{row.note}</span>
                </div>
              ))}
            </div>
          </div>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
              How Merchant Acceptance Works
            </h2>
            <div className="space-y-3.5">
              {[
                {
                  step: '01',
                  title: 'Configure Fiat & Network-Scoped Asset',
                  text: 'Select fiat display currency and exact blockchain token (e.g. USDT_TRC20 vs USDT_ERC20) with historical rate lock.',
                },
                {
                  step: '02',
                  title: 'Present Address & Scannable QR',
                  text: 'Customer receives a dedicated deposit address, exact pay amount, countdown timer, and live confirmation feed.',
                },
                {
                  step: '03',
                  title: 'Verify & Settle Atomically',
                  text: 'Duplicate TX constraints prevent double-crediting, and balanced DEBIT/CREDIT journals update merchant balances.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-[0_12px_30px_-22px_rgba(5,35,28,0.18)] transition-all hover:border-[#00674F]/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00674F]/10 px-3 py-1 text-[11px] font-extrabold text-[var(--brand-text)] dark:bg-[#19B77A]/15">
                      STEP {item.step}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-[#19B77A]" />
                  </div>
                  <div className="mt-2.5 text-sm font-bold text-[var(--text-primary)]">{item.title}</div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <SandboxQuoteEstimator />
          </div>
        </div>
      </section>

      <section className="bg-[#05231C] px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl">
              9 Validated Payment Lifecycle Statuses
            </h2>
            <p className="mt-2 text-sm text-[#D6EEE5]">
              Every order enforces server-side state transitions and dispatches signed webhook events.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lifecycleStatuses.map((s) => (
              <div
                key={s.status}
                className="rounded-2xl border border-white/10 bg-[#0A3027] p-5 transition-colors hover:border-[#19B77A]/50"
              >
                <Badge variant={s.variant}>{s.status}</Badge>
                <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#072B23] p-6">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#19B77A]/20 text-[#94DFC2]">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
                Business Problem Solved
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#D6EEE5]">
                Raw wallet addresses cannot track order IDs, rate expiration, underpayments, or
                cross-chain mistakes. CREXENA isolates assets by network and binds every checkout to
                an auditable PostgreSQL order record.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#072B23] p-6">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#19B77A]/20 text-[#94DFC2]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
                Acceptance vs Settlement
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#D6EEE5]">
                Incoming transfers remain pending during block confirmations and only credit{' '}
                <code className="font-bold text-[#94DFC2]">MERCHANT_AVAILABLE</code> once verified,
                separating unconfirmed acceptance from settled merchant balances and outgoing payouts.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#072B23] p-6">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#19B77A]/20 text-[#94DFC2]">
                <Wallet className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
                Use Cases &amp; Integration
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#D6EEE5]">
                Used across e-commerce, SaaS, and digital platforms via hosted{' '}
                <Link to="/products/payment-links" className="font-bold text-[#94DFC2] hover:underline">
                  Payment Links
                </Link>
                ,{' '}
                <Link to="/solutions/payment-widgets" className="font-bold text-[#94DFC2] hover:underline">
                  Widgets
                </Link>
                , or{' '}
                <Link to="/docs" className="font-bold text-[#94DFC2] hover:underline">
                  Developer Docs
                </Link>
                .
              </p>
              <Link
                to="/auth/register"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#00674F] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#19B77A]"
              >
                <span>Get Started</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PageFaqSection
        title="Crypto Payment Acceptance FAQ"
        subtitle="How CREXENA handles order lifecycle states, rate snapshots, and settlement accounting."
        items={acceptCryptoFaqs}
      />

      <PublicCtaBand />
    </div>
  );
}
