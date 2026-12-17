import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Lock, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchPublicCurrencies } from '../../services/api';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PageFaqSection } from '../../components/public/PageFaqSection';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Badge, Button, Card, Input, Select } from '../../components/ui';

const payoutFaqs = [
  {
    question: 'Why does CREXENA enforce maker-checker separation on Mass Payouts?',
    answer:
      'Maker-checker separation prevents any single compromised account from creating and approving a disbursement batch. Server validation blocks approval whenever approved_by equals requested_by.',
  },
  {
    question: 'How are destination addresses validated before funds are locked?',
    answer:
      'Each recipient address is checked against the selected blockchain network’s regex pattern and verified merchant withdrawal whitelists prior to moving funds from MERCHANT_AVAILABLE to MERCHANT_PAYOUT_LOCKED.',
  },
];

export function SolutionMassPayoutsPage(): JSX.Element {
  const [recipientCount, setRecipientCount] = useState('25');
  const [assetCode, setAssetCode] = useState('USDT_TRC20');

  const currenciesQuery = useQuery({
    queryKey: ['public-currencies-payouts'],
    queryFn: () => fetchPublicCurrencies({ payoutEnabled: true }),
  });

  const currencies = currenciesQuery.data ?? [];
  const selected = currencies.find((c) => c.assetCode === assetCode) ?? currencies[0];
  const count = Math.max(1, Number.parseInt(recipientCount, 10) || 1);
  const feeFixed = selected ? Number.parseFloat(selected.payoutFeeFixed) : 1;
  const totalFeeCrypto = feeFixed * count;

  return (
    <div>
      <PageSeo
        title="Mass Payouts — Maker-Checker & 2FA Bulk Crypto Disbursements"
        description="Automate single and CSV bulk cryptocurrency payouts with network address regex checks, withdrawal whitelists, TOTP 2FA, and maker-checker approval."
        path="/solutions/mass-payouts"
      />

      <PageHeroBanner
        badge="Mass Payouts"
        title="Audited Crypto Disbursements With Maker-Checker & 2FA"
        description="Execute single or CSV bulk payouts protected by network regex validation, withdrawal whitelists, atomic balance locking, and dual-operator TOTP approval."
        primaryCtaLabel="Get Started"
        primaryCtaTo="/auth/register"
        secondaryCtaLabel="Review Security Controls"
        secondaryCtaTo="/security"
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <Card title="Mandatory Payout Safeguards">
              <div className="space-y-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                <div className="flex items-start gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-4">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#00674F]/10 text-[var(--brand-text)] dark:bg-[#19B77A]/15">
                    <Users className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-bold text-[var(--text-primary)]">
                      Strict Maker-Checker Separation
                    </div>
                    Server validation prevents <code className="font-bold">approved_by === requested_by</code> so no single user can submit and approve a disbursement.
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-4">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#19B77A]/15 text-[#19B77A]">
                    <Lock className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-bold text-[var(--text-primary)]">
                      Server-Side TOTP 2FA &amp; Whitelists
                    </div>
                    Recipient addresses are checked against network regex rules and verified merchant withdrawal whitelists before locking funds.
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-4">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#00674F]/10 text-[var(--brand-text)] dark:bg-[#19B77A]/15">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-bold text-[var(--text-primary)]">
                      Double-Entry Balance Reservation
                    </div>
                    Funds transfer atomically from <code className="font-bold">MERCHANT_AVAILABLE</code> to <code className="font-bold">MERCHANT_PAYOUT_LOCKED</code> prior to broadcast.
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-6">
            <Card
              title="Batch Fee Estimator (Live DB Fees)"
              subtitle="Calculated from PostgreSQL payout_fee_fixed values"
              action={<Badge variant="info">CSV READY</Badge>}
            >
              <div className="space-y-4">
                <Select
                  label="Payout Asset & Network"
                  value={assetCode}
                  onChange={(e) => setAssetCode(e.target.value)}
                  options={
                    currencies.length > 0
                      ? currencies.map((c) => ({
                          label: `${c.assetCode} — Fixed Fee ${c.payoutFeeFixed} ${c.symbol}`,
                          value: c.assetCode,
                        }))
                      : [{ label: 'USDT_TRC20', value: 'USDT_TRC20' }]
                  }
                />
                <Input
                  label="Recipient Count (CSV Rows)"
                  type="number"
                  min="1"
                  max="5000"
                  value={recipientCount}
                  onChange={(e) => setRecipientCount(e.target.value)}
                />

                {selected && (
                  <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-5 text-xs">
                    <div className="flex justify-between pb-2.5">
                      <span className="text-[var(--text-secondary)]">Per-Recipient Fixed Fee</span>
                      <span className="font-bold">
                        {selected.payoutFeeFixed} {selected.symbol}
                      </span>
                    </div>
                    <div className="flex justify-between pb-2.5">
                      <span className="text-[var(--text-secondary)]">Minimum Per Payout</span>
                      <span className="font-bold">
                        {selected.minPayoutAmount} {selected.symbol}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[var(--border-color)] pt-3 text-sm font-extrabold">
                      <span>Estimated Total Network Fee ({count} rows)</span>
                      <span className="text-[var(--brand-text)]">
                        {totalFeeCrypto.toFixed(Math.min(selected.decimals, 6))} {selected.symbol}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-[#05231C] px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
              How Disbursements Work
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
              Upload a CSV batch or create a single payout from your settled{' '}
              <code className="font-bold text-[#94DFC2]">MERCHANT_AVAILABLE</code> balance. Funds lock atomically
              until an independent checker approves with TOTP 2FA.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">Use Cases</h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
              Built for global contractor payroll, marketplace seller settlements, and grant
              distributions across verified network addresses.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
              Supported Payout Assets
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
              Inspect fixed payout fees and minimum withdrawal rules across all active networks on{' '}
              <Link to="/currencies" className="font-bold text-[#94DFC2] hover:underline">
                Supported Currencies
              </Link>
              .
            </p>
            <Link to="/auth/register" className="mt-4 inline-block">
              <Button variant="primary" size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </section>

      <PageFaqSection
        title="Mass Payouts FAQ"
        subtitle="Governance, whitelist validation, and double-entry reservation rules."
        items={payoutFaqs}
      />

      <PublicCtaBand />
    </div>
  );
}
