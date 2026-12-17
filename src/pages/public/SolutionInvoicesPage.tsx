import { useState } from 'react';
import { CheckCircle2, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PageFaqSection } from '../../components/public/PageFaqSection';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { GeometricQrGraphic } from '../../components/public/PaynodeVisuals';
import { Badge, Button, Card, Input, Select } from '../../components/ui';

const invoiceFaqs = [
  {
    question: 'What problem do CREXENA Payment Invoices solve compared to plain wallet transfers?',
    answer:
      'Plain transfers lack line-item descriptions, sequential invoice numbering, due-date context, and PDF receipts. CREXENA invoices bind a formal INV-series document directly to a tracked crypto checkout.',
  },
  {
    question: 'How do customers pay an invoice?',
    answer:
      'Merchants share the public invoice URL (/i/:invoiceNumber). Customers review the billed amount, select or confirm the network-scoped asset, and transfer funds using the displayed address and QR code.',
  },
  {
    question: 'Are invoices usable for recurring B2B retainers?',
    answer:
      'Yes. Pair formal Payment Invoices with Recurring Payments (/solutions/subscriptions) for monthly or annual customer-authorized billing cycles.',
  },
];

export function SolutionInvoicesPage(): JSX.Element {
  const [customerName, setCustomerName] = useState('Nordic Cloud Commerce Ltd.');
  const [itemTitle, setItemTitle] = useState('Enterprise API Settlement Tier');
  const [amountUsd, setAmountUsd] = useState('1250.00');
  const [assetCode, setAssetCode] = useState('USDT_TRC20');

  return (
    <div>
      <PageSeo
        title="Payment Invoices — Sequential Crypto Invoicing & PDF Export"
        description="Issue itemized cryptocurrency invoices with sequential INV numbering, downloadable PDF documents, historical rate locks, and shareable checkout URLs."
        path="/solutions/invoices"
      />

      <PageHeroBanner
        badge="Payment Invoices"
        title="Formal Crypto Invoices With PDF Export & Public Links"
        description="Issue itemized invoices with unique sequential numbering, historical rate locks, downloadable PDF receipts, and dedicated public checkout URLs."
        primaryCtaLabel="Get Started"
        primaryCtaTo="/auth/register"
        secondaryCtaLabel="Explore API Integration"
        secondaryCtaTo="/crypto-api"
        visual={
          <div className="rounded-2xl border border-white/15 bg-[#05231C] p-6 text-white shadow-[0_24px_60px_-24px_rgba(5,35,28,0.45)]">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-extrabold tracking-wide text-white">INV-2026-0042</span>
              <span className="rounded-full bg-[#19B77A]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#19B77A]">
                PDF READY
              </span>
            </div>
            <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-[#0A3027] p-4 text-xs">
              <div className="flex justify-between text-[#D6EEE5]">
                <span>Sequential ID</span>
                <span className="font-bold text-white">Auto-Incremented</span>
              </div>
              <div className="flex justify-between text-[#D6EEE5]">
                <span>Public Route</span>
                <span className="font-bold text-[#94DFC2]">/i/:invoiceNumber</span>
              </div>
              <div className="flex justify-between text-[#D6EEE5]">
                <span>Settlement Track</span>
                <span className="font-bold text-[#19B77A]">Double-Entry Ledger</span>
              </div>
            </div>
          </div>
        }
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Card title="Interactive Invoice Preview Builder" subtitle="Customize fields to inspect the invoice format">
              <div className="space-y-4">
                <Input
                  label="Customer / Company"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
                <Input
                  label="Line Item Description"
                  value={itemTitle}
                  onChange={(e) => setItemTitle(e.target.value)}
                />
                <Input
                  label="Amount (USD)"
                  type="number"
                  min="1"
                  step="0.01"
                  value={amountUsd}
                  onChange={(e) => setAmountUsd(e.target.value)}
                />
                <Select
                  label="Preferred Network Asset"
                  value={assetCode}
                  onChange={(e) => setAssetCode(e.target.value)}
                  options={[
                    { label: 'Tether USD (USDT_TRC20)', value: 'USDT_TRC20' },
                    { label: 'USD Coin (USDC_ERC20)', value: 'USDC_ERC20' },
                    { label: 'Bitcoin (BTC)', value: 'BTC' },
                  ]}
                />
              </div>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <Card
              title="INV-2026-0042"
              subtitle="Live Invoice Document Layout"
              action={<Badge variant="warning">OPEN · SANDBOX</Badge>}
            >
              <div className="space-y-5 text-xs">
                <div className="flex flex-wrap justify-between gap-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-4">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Billed To
                    </div>
                    <div className="mt-1 text-sm font-extrabold text-[var(--text-primary)]">
                      {customerName || 'Merchant Client'}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Settlement Network
                    </div>
                    <div className="mt-1 inline-flex rounded-full bg-[#00674F]/10 px-3 py-0.5 font-bold text-[var(--brand-text)] dark:bg-[#19B77A]/15">
                      {assetCode}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#00674F]/10 text-[var(--brand-text)] dark:bg-[#19B77A]/15">
                      <FileText className="h-4 w-4" />
                    </span>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {itemTitle || 'Service Invoice'}
                    </span>
                  </div>
                  <span className="text-lg font-extrabold text-[var(--brand-text)]">
                    ${Number.parseFloat(amountUsd || '0').toFixed(2)} USD
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-color)] pt-5">
                  <div className="space-y-1 text-[var(--text-secondary)]">
                    <div className="font-bold text-[var(--text-primary)]">
                      Public Checkout &amp; PDF Ready
                    </div>
                    <div>Includes shareable token URL and PDF document generation.</div>
                  </div>
                  <div className="rounded-2xl border border-[var(--border-color)] bg-white p-3 shadow-sm">
                    <GeometricQrGraphic size={76} />
                  </div>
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
              How Merchants Use Invoices
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
              Create itemized B2B or client invoices inside the merchant workspace with customer
              details, line items, and preferred network assets—requiring zero frontend integration.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
              Capabilities &amp; Use Cases
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#D6EEE5]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                <span>Consulting retainers, SaaS annual contracts, and supplier billing</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                <span>Sequential INV-series numbering with PDF generation</span>
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
              Related Billing Tools
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
              Need instant no-form links or automated renewal schedules? Explore{' '}
              <Link to="/products/payment-links" className="font-bold text-[#94DFC2] hover:underline">
                Payment Links
              </Link>{' '}
              and{' '}
              <Link to="/solutions/subscriptions" className="font-bold text-[#94DFC2] hover:underline">
                Recurring Payments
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
        title="Payment Invoices FAQ"
        subtitle="Details on sequential invoicing, PDF receipts, and checkout links."
        items={invoiceFaqs}
      />

      <PublicCtaBand />
    </div>
  );
}
