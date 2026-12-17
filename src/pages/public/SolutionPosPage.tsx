import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Delete } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchPublicCurrencies } from '../../services/api';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PageFaqSection } from '../../components/public/PageFaqSection';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { GeometricQrGraphic } from '../../components/public/PaynodeVisuals';
import { Badge, Button, Card, Select } from '../../components/ui';

const posFaqs = [
  {
    question: 'Does CREXENA Point of Sale require dedicated payment terminal hardware?',
    answer:
      'No. The browser-based POS terminal runs on any tablet, smartphone, or counter laptop with internet access.',
  },
  {
    question: 'Which networks work well for in-person counter checkouts?',
    answer:
      'Low-confirmation networks such as Solana (SOL / USDC_SOL), Tron (USDT_TRC20), Polygon (USDT_POLYGON), and XRP Ledger provide fast confirmation UX at the counter.',
  },
];

export function SolutionPosPage(): JSX.Element {
  const [amountInput, setAmountInput] = useState('42.50');
  const [assetCode, setAssetCode] = useState('USDT_TRC20');

  const currenciesQuery = useQuery({
    queryKey: ['public-currencies-pos'],
    queryFn: () => fetchPublicCurrencies(),
  });
  const currencies = currenciesQuery.data ?? [];
  const selected = currencies.find((c) => c.assetCode === assetCode) ?? currencies[0];
  const rateUsd = selected?.rateUsd ? Number.parseFloat(selected.rateUsd) : 1;
  const usdNumeric = Number.parseFloat(amountInput) || 0;
  const cryptoAmount = rateUsd > 0 ? usdNumeric / rateUsd : 0;

  const pressKey = (key: string) => {
    setAmountInput((prev) => {
      if (key === 'C') return '0';
      if (key === '.' && prev.includes('.')) return prev;
      if (prev === '0' && key !== '.') return key;
      if (prev.length >= 9) return prev;
      return `${prev}${key}`;
    });
  };

  return (
    <div>
      <PageSeo
        title="Point of Sale (POS) — Browser Crypto Retail Terminal"
        description="Accept cryptocurrency over the counter using CREXENA browser-based Point of Sale with live PostgreSQL exchange rates and instant QR generation."
        path="/solutions/pos"
      />

      <PageHeroBanner
        badge="Point of Sale (POS)"
        title="Browser Crypto POS Terminal for Physical & Pop-Up Retail"
        description="Accept cryptocurrency over the counter from any tablet, laptop, or mobile browser using real-time exchange rates and instant QR generation."
        primaryCtaLabel="Get Started"
        primaryCtaTo="/auth/register"
        secondaryCtaLabel="Inspect Supported Assets"
        secondaryCtaTo="/currencies"
      />

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <Card title="POS Keypad Simulator" subtitle="Enter sale total in USD">
              <div className="mb-4 rounded-2xl border border-[#00674F]/20 bg-[#05231C] p-5 text-right text-white shadow-inner">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#94DFC2]">
                  Sale Subtotal (USD)
                </div>
                <div className="mt-1 text-3xl font-extrabold text-white">
                  ${usdNumeric.toFixed(2)}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'C'].map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => pressKey(k)}
                    className={`h-12 rounded-xl border text-base font-bold transition-all active:scale-95 ${
                      k === 'C'
                        ? 'border-[#DC2626]/30 bg-[#DC2626]/10 text-[#DC2626] hover:bg-[#DC2626]/15'
                        : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm hover:border-[#00674F] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>

              <div className="mt-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  leftIcon={<Delete className="h-3.5 w-3.5" />}
                  onClick={() =>
                    setAmountInput((prev) => (prev.length > 1 ? prev.slice(0, -1) : '0'))
                  }
                >
                  Backspace
                </Button>
              </div>
            </Card>
          </div>

          <div className="md:col-span-6">
            <Card
              title="Customer QR Display"
              subtitle="Live rate conversion from PostgreSQL"
              action={<Badge variant="sandbox">POS SANDBOX</Badge>}
            >
              <div className="space-y-4">
                <Select
                  label="Customer Asset"
                  value={assetCode}
                  onChange={(e) => setAssetCode(e.target.value)}
                  options={
                    currencies.length > 0
                      ? currencies.map((c) => ({
                          label: `${c.name} (${c.assetCode})`,
                          value: c.assetCode,
                        }))
                      : [{ label: 'USDT_TRC20', value: 'USDT_TRC20' }]
                  }
                />

                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-4 text-center">
                  <div className="text-xs text-[var(--text-secondary)]">Due on {selected?.network.name ?? 'Network'}</div>
                  <div className="mt-1 text-2xl font-extrabold text-[var(--brand-text)]">
                    {cryptoAmount.toFixed(6)} {selected?.symbol ?? 'USDT'}
                  </div>
                </div>

                <div className="flex justify-center rounded-2xl border border-[var(--border-color)] bg-white p-5 shadow-sm">
                  <GeometricQrGraphic size={128} />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-[#05231C] px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
              How Merchants Use POS
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
              Cashiers key in the fiat sale amount, choose the customer&apos;s preferred blockchain
              asset, and present the scannable QR code on the counter screen.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
              Retail &amp; Event Use Cases
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
              Built for cafes, electronics boutiques, conference booths, and hybrid{' '}
              <Link to="/solutions/online-businesses" className="font-bold text-[#94DFC2] hover:underline">
                Online Businesses
              </Link>{' '}
              accepting in-person crypto payments.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
              Unified Accounting
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
              Every POS payment settles into the same PostgreSQL double-entry ledger alongside web
              invoices and API orders.
            </p>
            <Link to="/auth/register" className="mt-4 inline-block">
              <Button variant="primary" size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </section>

      <PageFaqSection
        title="Point of Sale (POS) FAQ"
        subtitle="Accepting in-person crypto payments from any standard browser."
        items={posFaqs}
      />

      <PublicCtaBand />
    </div>
  );
}
