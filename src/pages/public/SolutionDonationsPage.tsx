import { useState } from 'react';
import { HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PageFaqSection } from '../../components/public/PageFaqSection';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { GeometricQrGraphic } from '../../components/public/PaynodeVisuals';
import { Badge, Button, Card, Input, Select } from '../../components/ui';

const donationFaqs = [
  {
    question: 'Do contributors need to register on CREXENA to donate?',
    answer:
      'No. Donors open the public campaign link, pick or enter an amount, and transfer directly from their wallet to the generated network-isolated address.',
  },
  {
    question: 'How do nonprofits track contributions by campaign?',
    answer:
      'Each donation campaign maps incoming transfers to ledger postings and timestamped USD valuation snapshots for transparent internal reporting.',
  },
];

export function SolutionDonationsPage(): JSX.Element {
  const [causeName, setCauseName] = useState('Open Source Cryptography Grant');
  const [suggestedUsd, setSuggestedUsd] = useState('25');
  const [assetCode, setAssetCode] = useState('SOL');

  return (
    <div>
      <PageSeo
        title="Donation Tools — Crypto Fundraising Links & QR Checkout"
        description="Accept flexible cryptocurrency donations for nonprofits and open-source maintainers with scannable QR codes and transparent ledger logs."
        path="/solutions/donations"
      />

      <PageHeroBanner
        badge="Donation Tools"
        title="Borderless Crypto Donations for Creators & Non-Profits"
        description="Launch shareable donation links with flexible donor amounts, transparent multi-network QR displays, and real-time transaction history."
        primaryCtaLabel="Get Started"
        primaryCtaTo="/auth/register"
        secondaryCtaLabel="Nonprofits Solution"
        secondaryCtaTo="/solutions/nonprofits"
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Card title="Donation Campaign Preview">
              <div className="space-y-4">
                <Input
                  label="Campaign / Maintainer Name"
                  value={causeName}
                  onChange={(e) => setCauseName(e.target.value)}
                />
                <Input
                  label="Suggested Contribution (USD)"
                  type="number"
                  min="1"
                  value={suggestedUsd}
                  onChange={(e) => setSuggestedUsd(e.target.value)}
                />
                <Select
                  label="Primary Network Asset"
                  value={assetCode}
                  onChange={(e) => setAssetCode(e.target.value)}
                  options={[
                    { label: 'Solana (SOL)', value: 'SOL' },
                    { label: 'Bitcoin (BTC)', value: 'BTC' },
                    { label: 'USD Coin (USDC_SOL)', value: 'USDC_SOL' },
                    { label: 'Tether (USDT_POLYGON)', value: 'USDT_POLYGON' },
                  ]}
                />
              </div>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <Card
              title={causeName || 'Crypto Donation Page'}
              subtitle="Shareable public donation checkout preview"
              action={<Badge variant="success">FLEXIBLE AMOUNT</Badge>}
            >
              <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-2">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--brand-text)]">
                    <HeartHandshake className="h-4 w-4 text-[#19B77A]" />
                    <span>Direct Settlement · Zero Intermediaries</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['10', '25', '50', '100'].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setSuggestedUsd(preset)}
                        className={`rounded-full border px-4 py-1.5 text-xs font-bold transition-all ${
                          suggestedUsd === preset
                            ? 'border-[#00674F] bg-[#00674F] text-white shadow-sm'
                            : 'border-[var(--border-color)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[#00674F]/40'
                        }`}
                      >
                        ${preset}
                      </button>
                    ))}
                  </div>
                  <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] px-4 py-3 text-xs text-[var(--text-secondary)]">
                    Active contribution: <span className="font-extrabold text-[var(--text-primary)]">${suggestedUsd || '0'} USD</span> via{' '}
                    <span className="font-extrabold text-[var(--brand-text)]">{assetCode}</span>
                  </div>
                </div>

                <div className="flex justify-center rounded-2xl border border-[var(--border-color)] bg-white p-5 shadow-sm">
                  <GeometricQrGraphic size={116} />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-[#05231C] px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">Problem Solved</h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
              Global supporters frequently encounter foreign card rejections or high cross-border
              processing deductions. Donation Tools accept direct crypto contributions cleanly.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">How Organizations Use It</h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
              Publish campaign links with preset USD tiers and isolated network choices like SOL,
              USDC_SOL, BTC, or USDT_POLYGON.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">Related Solutions</h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
              Explore our full guide for{' '}
              <Link to="/solutions/nonprofits" className="font-bold text-[#94DFC2] hover:underline">
                Nonprofits &amp; Donations
              </Link>{' '}
              or shareable{' '}
              <Link to="/products/payment-links" className="font-bold text-[#94DFC2] hover:underline">
                Payment Links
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
        title="Donation Tools FAQ"
        subtitle="Supporting flexible contributions across isolated blockchain networks."
        items={donationFaqs}
      />

      <PublicCtaBand />
    </div>
  );
}
