import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Copy, Check, Link2, QrCode, ShieldCheck } from 'lucide-react';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PageFaqSection } from '../../components/public/PageFaqSection';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { GeometricQrGraphic } from '../../components/public/PaynodeVisuals';
import { Badge, Button, Card, Input, Select } from '../../components/ui';
import { useToast } from '../../contexts/ToastContext';

const paymentLinkFaqs = [
  {
    question: 'Do customers need a CREXENA account to pay through a Payment Link?',
    answer:
      'No. A Payment Link opens a hosted checkout page with the requested amount, selected network asset, deposit address, and QR code. Customers pay directly from any external wallet supporting that exact network.',
  },
  {
    question: 'How does CREXENA handle exchange rate fluctuations on a Payment Link?',
    answer:
      'When a customer initiates checkout on a link, CREXENA captures a timestamped exchange rate snapshot for the selected currency and locks the payment window so both merchant and payer see the exact crypto amount required.',
  },
  {
    question: 'Can a Payment Link restrict which blockchain network a customer uses?',
    answer:
      'Yes. Because assets are isolated per blockchain network (such as USDT_TRC20 versus USDT_ERC20), merchants can specify an exact settlement asset or allow selection among active network-scoped currencies.',
  },
  {
    question: 'How do merchants verify that a Payment Link order settled?',
    answer:
      'Every completed payment transitions through validated lifecycle statuses up to FINISHED, records balanced DEBIT/CREDIT postings in the merchant double-entry ledger, and dispatches webhook notifications when configured.',
  },
];

export function ProductPaymentLinksPage(): JSX.Element {
  const [title, setTitle] = useState('Annual API Starter License');
  const [slug, setSlug] = useState('annual-api-starter');
  const [amountUsd, setAmountUsd] = useState('199.00');
  const [assetCode, setAssetCode] = useState('USDT_TRC20');
  const [copied, setCopied] = useState(false);
  const { pushToast } = useToast();

  const cleanSlug =
    slug
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'checkout-link';
  const shareUrl = `https://pay.crexena.io/l/${cleanSlug}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      pushToast({ variant: 'success', title: 'Link Copied', message: shareUrl });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      pushToast({ variant: 'warning', title: 'Clipboard Blocked', message: 'Copy the URL manually.' });
    }
  };

  return (
    <div>
      <PageSeo
        title="Payment Links — Shareable Cryptocurrency Checkout URLs"
        description="Create reusable or fixed-amount crypto Payment Links with CREXENA. Share URLs over email, messaging, or social channels with network-isolated asset settlement."
        path="/products/payment-links"
      />

      <PageHeroBanner
        badge="Payment Links"
        title="Shareable Crypto Payment Links Without Frontend Code"
        description="Generate hosted cryptocurrency checkout URLs that businesses can share via email, support tickets, proposals, or QR codes while tracking every settlement in a double-entry ledger."
        primaryCtaLabel="Get Started"
        primaryCtaTo="/auth/register"
        secondaryCtaLabel="Compare Payment Invoices"
        secondaryCtaTo="/solutions/invoices"
        visual={
          <div className="rounded-2xl border border-white/15 bg-[#05231C] p-6 text-white shadow-[0_24px_60px_-24px_rgba(5,35,28,0.45)]">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#94DFC2]">
                <Link2 className="h-4 w-4" />
                <span>pay.crexena.io/l/annual-api-starter</span>
              </div>
              <span className="rounded-full bg-[#19B77A]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#19B77A]">
                HOSTED URL
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0A3027] p-4">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#94DFC2]">Fixed Checkout</div>
                <div className="mt-0.5 text-lg font-extrabold text-white">$199.00 USD</div>
                <div className="mt-1 text-xs text-[#D6EEE5]">Asset: USDT_TRC20 · Rate Locked</div>
              </div>
              <div className="rounded-xl bg-white p-2">
                <GeometricQrGraphic size={64} />
              </div>
            </div>
          </div>
        }
      />

      {/* Interactive Payment Link Builder + Preview */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Card
              title="Payment Link Configurator"
              subtitle="Preview how a merchant configures a shareable checkout slug"
            >
              <div className="space-y-4">
                <Input
                  label="Checkout Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <Input
                  label="URL Slug"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  helperText={`Hosted path preview: /l/${cleanSlug}`}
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
                  label="Default Network Asset"
                  value={assetCode}
                  onChange={(e) => setAssetCode(e.target.value)}
                  options={[
                    { label: 'Tether USD (USDT_TRC20)', value: 'USDT_TRC20' },
                    { label: 'Tether USD (USDT_SOL)', value: 'USDT_SOL' },
                    { label: 'USD Coin (USDC_ERC20)', value: 'USDC_ERC20' },
                    { label: 'Bitcoin (BTC)', value: 'BTC' },
                  ]}
                />
              </div>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <Card
              title="Hosted Link Preview"
              subtitle="Customer checkout destination"
              action={<Badge variant="sandbox">SANDBOX PREVIEW</Badge>}
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] px-4 py-3 text-xs">
                  <div className="flex items-center gap-2 font-bold text-[var(--text-primary)]">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#00674F]/10 text-[var(--brand-text)] dark:bg-[#19B77A]/15">
                      <Link2 className="h-4 w-4" />
                    </span>
                    <span className="break-all">{shareUrl}</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => void handleCopy()}
                    leftIcon={
                      copied ? (
                        <Check className="h-3.5 w-3.5 text-[#19B77A]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )
                    }
                  >
                    {copied ? 'Copied' : 'Copy URL'}
                  </Button>
                </div>

                <div className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-[0_14px_34px_-24px_rgba(5,35,28,0.28)]">
                  <div className="flex items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-subtle)] px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#00674F]/40" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#00674F]/25" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#00674F]/15" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
                      CREXENA Hosted Checkout
                    </span>
                  </div>
                  <div className="grid grid-cols-1 items-center gap-6 p-6 sm:grid-cols-12">
                    <div className="space-y-2.5 sm:col-span-7">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--brand-text)]">
                        Awaiting Payment
                      </div>
                      <div className="text-lg font-extrabold text-[var(--text-primary)]">
                        {title || 'Merchant Payment Link'}
                      </div>
                      <div className="text-3xl font-extrabold text-[var(--brand-text)]">
                        ${Number.parseFloat(amountUsd || '0').toFixed(2)} USD
                      </div>
                      <div className="text-xs text-[var(--text-secondary)]">
                        Network-scoped settlement asset:{' '}
                        <strong className="text-[var(--text-primary)]">{assetCode}</strong>
                      </div>
                      <div className="inline-flex items-center gap-1.5 pt-2 text-[11px] text-[var(--text-muted)]">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#19B77A]" />
                        <span>Timestamped exchange rate lock &amp; confirmation tracking</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border-color)] bg-white p-4 shadow-sm sm:col-span-5">
                      <GeometricQrGraphic size={112} />
                      <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#05231C]">
                        <QrCode className="h-3 w-3" /> Scan to Open
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Product Explanation, Problem Solved & Workflow */}
      <section className="bg-[#05231C] px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-extrabold uppercase tracking-tight text-white">
                Zero-Integration Checkout Over Any Channel
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D6EEE5]">
                Many businesses need to collect cryptocurrency payments before building a full API
                checkout or outside a traditional shopping cart. Sharing raw wallet addresses in chat
                or email creates reconciliation errors, expired quotes, and mismatched tokens across
                networks.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#D6EEE5]">
                CREXENA Payment Links replace static wallet addresses with structured checkout URLs.
                Each visit creates a tracked payment order with an isolated network asset, exact
                crypto due amount, and automated ledger posting upon confirmation.
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-[#0A3027] p-6">
              <div className="mb-4 text-xs font-extrabold uppercase tracking-wider text-[#94DFC2]">
                How the Payment Link Flow Works
              </div>
              <ol className="space-y-3 text-xs leading-relaxed text-[#D6EEE5]">
                <li className="rounded-xl border border-white/10 bg-[#072B23] p-3">
                  <strong className="text-white">1. Configure Link Parameters:</strong> Set the
                  title, fiat price, slug, and allowed network-scoped assets from the merchant
                  workspace.
                </li>
                <li className="rounded-xl border border-white/10 bg-[#072B23] p-3">
                  <strong className="text-white">2. Share Across Channels:</strong> Paste the URL
                  into client emails, support portals, community announcements, or QR cards.
                </li>
                <li className="rounded-xl border border-white/10 bg-[#072B23] p-3">
                  <strong className="text-white">3. Rate Lock &amp; Transfer:</strong> When the
                  customer opens the link, CREXENA snapshots the USD rate, issues a deposit address,
                  and monitors required block confirmations.
                </li>
                <li className="rounded-xl border border-white/10 bg-[#072B23] p-3">
                  <strong className="text-white">4. Ledger Settlement:</strong> Confirmed funds post
                  to <code className="font-bold text-[#94DFC2]">MERCHANT_AVAILABLE</code> in the
                  double-entry ledger, separated from platform fees and payouts.
                </li>
              </ol>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
              <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
                Key Capabilities
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#D6EEE5]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                  <span>Reusable URLs or single-order checkouts with clean slugs</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                  <span>Network-specific validation preventing ERC20/TRC20 collisions</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                  <span>Unified transaction history alongside API and invoice orders</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
              <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
                Common Merchant Use Cases
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#D6EEE5]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                  <span>B2B deposits, consulting retainers, and custom quotes</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                  <span>Digital downloads, event registrations, and community passes</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                  <span>Social-commerce sellers operating without a full storefront</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
              <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
                Integration &amp; Next Steps
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
                No backend code is required to share Payment Links. When your team is ready for
                programmatic order creation or custom site embeds, combine links with{' '}
                <Link to="/solutions/payment-buttons" className="font-bold text-[#94DFC2] hover:underline">
                  Payment Buttons
                </Link>{' '}
                or{' '}
                <Link to="/docs" className="font-bold text-[#94DFC2] hover:underline">
                  Developer Documentation
                </Link>
                .
              </p>
              <Link
                to="/auth/register"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#00674F] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#19B77A]"
              >
                <span>Create a Merchant Account</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PageFaqSection
        title="Payment Links FAQ"
        subtitle="How shareable links fit into CREXENA payment acceptance and settlement."
        items={paymentLinkFaqs}
      />

      <PublicCtaBand />
    </div>
  );
}
