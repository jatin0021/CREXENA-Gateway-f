import { Database, FileCheck2, KeyRound, Lock, Scale, ShieldCheck } from 'lucide-react';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Card } from '../../components/ui';

const securityPillars = [
  {
    icon: Lock,
    title: 'AES-256-GCM Secret Encryption',
    detail:
      'Provider API credentials, TOTP 2FA seeds, and webhook signing secrets are encrypted using AES-256-GCM with unique IVs and auth tags, and stripped from all frontend API responses.',
  },
  {
    icon: Database,
    title: 'Double-Entry Ledger Invariants',
    detail:
      'All monetary settlements, fees, payout reservations, and refunds write balanced DEBIT and CREDIT postings inside PostgreSQL transactions using DECIMAL(36,18) precision.',
  },
  {
    icon: ShieldCheck,
    title: 'Duplicate Blockchain TX Guard',
    detail:
      'A composite unique constraint across (network_id, tx_hash, output_index, to_address) paired with confirmation threshold verification blocks double-credit attacks.',
  },
  {
    icon: KeyRound,
    title: 'Maker-Checker Payouts & 2FA',
    detail:
      'Payout submissions require valid destination regex/whitelist checks and server-side TOTP verification, and forbid the maker from approving their own payout batch.',
  },
  {
    icon: FileCheck2,
    title: 'Audited KYC Verification',
    detail:
      'Dedicated kyc_submissions, kyc_documents (SHA-256 fingerprinted), and append-only kyc_audit_history tables govern live-mode eligibility.',
  },
  {
    icon: Scale,
    title: 'Reconciliation & Replay Protection',
    detail:
      'Reconciliation runs audit ledger sums against account balances and confirmed TXs, while Idempotency-Key records and HMAC timestamps prevent replay attacks.',
  },
];

export function SecurityPage(): JSX.Element {
  return (
    <div>
      <PageSeo
        title="Security Architecture — Encryption, Double-Entry Ledger & 2FA"
        description="Learn how CREXENA protects merchant settlements with AES-256-GCM secret encryption, PostgreSQL double-entry ledger invariants, duplicate TX guards, and maker-checker 2FA."
        path="/security"
      />
      <PageHeroBanner
        badge="Security Architecture"
        title="Cryptographic & Financial Integrity at Every Layer"
        description="CREXENA is engineered around strict separation of duties, immutable accounting, encrypted secret vaults, and transparent sandbox/live isolation."
        primaryCtaLabel="Explore API Docs"
        primaryCtaTo="/docs"
        secondaryCtaLabel="Contact Security Team"
        secondaryCtaTo="/contact"
        visual={
          <div className="rounded-2xl border border-white/15 bg-[#05231C] p-6 text-white shadow-[0_24px_60px_-24px_rgba(5,35,28,0.45)]">
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#94DFC2]">
              Defense-In-Depth Stack
            </div>
            <div className="mt-4 space-y-2.5 text-xs">
              {[
                { k: 'Encryption', v: 'AES-256-GCM + Unique IV' },
                { k: 'Ledger Precision', v: 'DECIMAL(36,18) Balanced' },
                { k: 'Payout Governance', v: 'TOTP 2FA + Maker-Checker' },
              ].map((row) => (
                <div
                  key={row.k}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0A3027] px-4 py-2.5"
                >
                  <span className="text-[#D6EEE5]">{row.k}</span>
                  <span className="font-bold text-[#19B77A]">{row.v}</span>
                </div>
              ))}
            </div>
          </div>
        }
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {securityPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card
                key={pillar.title}
                title={pillar.title}
                className="transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00674F]/45"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#00674F]/10 text-[var(--brand-text)] dark:bg-[#19B77A]/15">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {pillar.detail}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      <PublicCtaBand />
    </div>
  );
}
