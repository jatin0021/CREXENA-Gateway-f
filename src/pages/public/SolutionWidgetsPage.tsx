import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchPublicCurrencies } from '../../services/api';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PageFaqSection } from '../../components/public/PageFaqSection';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { GeometricQrGraphic } from '../../components/public/PaynodeVisuals';
import { Badge, Button, Card, Input, Select } from '../../components/ui';

const widgetFaqs = [
  {
    question: 'Does the Payment Widget support both Light and Dark websites?',
    answer:
      'Yes. Merchants can configure LIGHT or DARK theme presets so embedded checkout widgets blend cleanly with SaaS portals, gaming platforms, or e-commerce carts.',
  },
  {
    question: 'How does the widget display accurate crypto totals?',
    answer:
      'Widget amounts pull live USD exchange rates and network-scoped asset options directly from the CREXENA PostgreSQL currency directory.',
  },
];

export function SolutionWidgetsPage(): JSX.Element {
  const [widgetTitle, setWidgetTitle] = useState('CREXENA Checkout Widget');
  const [fiatAmount, setFiatAmount] = useState('120.00');
  const [widgetTheme, setWidgetTheme] = useState<'LIGHT' | 'DARK'>('LIGHT');
  const [assetCode, setAssetCode] = useState('USDT_TRC20');

  const currenciesQuery = useQuery({
    queryKey: ['public-currencies-widget'],
    queryFn: () => fetchPublicCurrencies(),
  });
  const currencies = currenciesQuery.data ?? [];
  const selectedCurrency = currencies.find((c) => c.assetCode === assetCode) ?? currencies[0];

  const rate = selectedCurrency?.rateUsd ? Number.parseFloat(selectedCurrency.rateUsd) : 1;
  const cryptoTotal = rate > 0 ? (Number.parseFloat(fiatAmount) || 0) / rate : 0;

  return (
    <div>
      <PageSeo
        title="Payment Widgets — Theme-Aware Embeddable Crypto Checkout"
        description="Embed CREXENA Light or Dark cryptocurrency checkout widgets into web apps with real-time PostgreSQL exchange rates and isolated network asset selection."
        path="/solutions/payment-widgets"
      />

      <PageHeroBanner
        badge="Payment Widgets"
        title="Configurable Multi-Asset Embeddable Widgets"
        description="Embed an interactive checkout widget directly into web apps with selectable Light/Dark styling, real-time asset conversion, and QR delivery."
        primaryCtaLabel="Get Started"
        primaryCtaTo="/auth/register"
        secondaryCtaLabel="Compare Payment Buttons"
        secondaryCtaTo="/solutions/payment-buttons"
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Card title="Widget Parameters">
              <div className="space-y-4">
                <Input
                  label="Widget Header"
                  value={widgetTitle}
                  onChange={(e) => setWidgetTitle(e.target.value)}
                />
                <Input
                  label="Default Fiat Amount (USD)"
                  type="number"
                  min="1"
                  value={fiatAmount}
                  onChange={(e) => setFiatAmount(e.target.value)}
                />
                <Select
                  label="Default Crypto Asset"
                  value={assetCode}
                  onChange={(e) => setAssetCode(e.target.value)}
                  options={
                    currencies.length > 0
                      ? currencies.map((c) => ({
                          label: `${c.assetCode} (${c.network.code})`,
                          value: c.assetCode,
                        }))
                      : [{ label: 'USDT_TRC20 (TRX)', value: 'USDT_TRC20' }]
                  }
                />
                <div className="grid grid-cols-2 gap-2">
                  {(['LIGHT', 'DARK'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setWidgetTheme(mode)}
                      className={`rounded-xl border py-2.5 text-xs font-bold transition-all ${
                        widgetTheme === mode
                          ? 'border-[#00674F] bg-[#00674F] text-white shadow-sm'
                          : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[#00674F]/40'
                      }`}
                    >
                      {mode} THEME
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <div
              className={`rounded-2xl border p-6 shadow-[0_24px_60px_-24px_rgba(5,35,28,0.35)] transition-colors ${
                widgetTheme === 'DARK'
                  ? 'border-[#144D3E] bg-[#05231C] text-white'
                  : 'border-[#C5DDD4] bg-white text-[#0B2E25]'
              }`}
            >
              <div className="flex items-center justify-between border-b border-current/15 pb-4">
                <div>
                  <div className="text-sm font-extrabold">{widgetTitle}</div>
                  <div className="text-xs opacity-70">Network-isolated checkout</div>
                </div>
                <Badge variant="sandbox">SANDBOX</Badge>
              </div>

              <div className="mt-5 grid grid-cols-1 items-center gap-6 sm:grid-cols-2">
                <div className="space-y-3.5 text-xs">
                  <div>
                    <div className="opacity-70">Fiat Total</div>
                    <div className="text-xl font-extrabold">${Number.parseFloat(fiatAmount || '0').toFixed(2)} USD</div>
                  </div>
                  <div>
                    <div className="opacity-70">Pay Exactly ({selectedCurrency?.assetCode ?? assetCode})</div>
                    <div className="text-2xl font-extrabold text-[#19B77A]">
                      {cryptoTotal.toFixed(6)} {selectedCurrency?.symbol ?? 'USDT'}
                    </div>
                  </div>
                  <div>
                    <div className="opacity-70">Required Confirmations</div>
                    <div className="font-bold">
                      {selectedCurrency?.network.requiredConfirmations ?? 19} blocks ({selectedCurrency?.network.name ?? 'Tron'})
                    </div>
                  </div>
                </div>

                <div className="flex justify-center rounded-2xl border border-current/20 bg-white p-5 shadow-sm">
                  <GeometricQrGraphic size={116} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#05231C] px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
              What Payment Widgets Solve
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
              Instead of maintaining custom QR renderers, rate calculators, and chain-warning copy
              in your own UI, embed CREXENA&apos;s pre-configured widget container.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
              Key Capabilities
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#D6EEE5]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                <span>Light and Dark embed presets matching merchant branding</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                <span>Network-isolated currency picker with live USD conversion</span>
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
              Ideal Use Cases
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
              Built for e-commerce checkout drawers, SaaS billing upgrades, and gaming top-ups.
              Explore{' '}
              <Link to="/solutions/ecommerce" className="font-bold text-[#94DFC2] hover:underline">
                E-commerce
              </Link>{' '}
              and{' '}
              <Link to="/solutions/gaming" className="font-bold text-[#94DFC2] hover:underline">
                Gaming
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
        title="Payment Widgets FAQ"
        subtitle="Theme customization, asset selection, and embedding workflows."
        items={widgetFaqs}
      />

      <PublicCtaBand />
    </div>
  );
}
