import { useState } from 'react';
import { Check, CheckCircle2, Copy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PageFaqSection } from '../../components/public/PageFaqSection';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Button, Card, Input, Select } from '../../components/ui';
import { useToast } from '../../contexts/ToastContext';

const buttonFaqs = [
  {
    question: 'Do HTML Payment Buttons require a JavaScript SDK?',
    answer:
      'No. Generated Payment Buttons are pure HTML anchor elements styled cleanly with zero external JavaScript bundles.',
  },
  {
    question: 'When should a business choose a Payment Button over a Payment Widget?',
    answer:
      'Choose Payment Buttons for simple fixed-price landing pages or static blogs where clicking redirects to CREXENA hosted checkout. Choose Payment Widgets when you want asset selection embedded inline on your page.',
  },
];

export function SolutionButtonsPage(): JSX.Element {
  const [label, setLabel] = useState('Pay with Crypto');
  const [amount, setAmount] = useState('49.00');
  const [assetCode, setAssetCode] = useState('USDT_TRC20');
  const [buttonColor, setButtonColor] = useState('#00674F');
  const [copied, setCopied] = useState(false);
  const { pushToast } = useToast();

  const htmlSnippet = `<a
  href="https://pay.crexena.io/checkout?amount=${amount}&currency=USD&asset=${assetCode}"
  style="display:inline-block;padding:12px 24px;background:${buttonColor};color:#FFFFFF;font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;font-size:14px;text-decoration:none;border-radius:10px;"
>
  ${label} — $${amount}
</a>`;

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(htmlSnippet);
      setCopied(true);
      pushToast({ variant: 'success', title: 'HTML Copied', message: 'Embeddable button code copied.' });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      pushToast({ variant: 'warning', title: 'Clipboard Blocked', message: 'Copy code manually below.' });
    }
  };

  return (
    <div>
      <PageSeo
        title="Payment Buttons — Embeddable HTML Crypto Checkout Buttons"
        description="Configure zero-dependency HTML crypto payment buttons with custom labels, fixed USD amounts, and emerald/forest brand styling for landing pages."
        path="/solutions/payment-buttons"
      />

      <PageHeroBanner
        badge="Payment Buttons"
        title="Embeddable HTML Crypto Payment Buttons"
        description="Configure fixed-amount checkout buttons with zero JavaScript overhead and drop them directly into landing pages or SaaS pricing tables."
        primaryCtaLabel="Get Started"
        primaryCtaTo="/auth/register"
        secondaryCtaLabel="Explore Payment Widgets"
        secondaryCtaTo="/solutions/payment-widgets"
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Card title="Button Configurator">
              <div className="space-y-4">
                <Input label="Button Label" value={label} onChange={(e) => setLabel(e.target.value)} />
                <Input
                  label="Fiat Amount (USD)"
                  type="number"
                  min="1"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
                <Select
                  label="Default Asset"
                  value={assetCode}
                  onChange={(e) => setAssetCode(e.target.value)}
                  options={[
                    { label: 'USDT_TRC20', value: 'USDT_TRC20' },
                    { label: 'BTC', value: 'BTC' },
                    { label: 'ETH', value: 'ETH' },
                    { label: 'SOL', value: 'SOL' },
                  ]}
                />
                <div>
                  <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Brand Color
                  </div>
                  <div className="flex gap-2">
                    {[
                      { label: 'Emerald', hex: '#00674F' },
                      { label: 'Forest', hex: '#09362B' },
                      { label: 'Mint', hex: '#19B77A' },
                    ].map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        onClick={() => setButtonColor(c.hex)}
                        className={`flex-1 rounded-xl border-2 py-2.5 text-xs font-bold text-white transition-all ${
                          buttonColor === c.hex ? 'border-[#05231C] shadow-md dark:border-white' : 'border-transparent opacity-85 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <Card title="Live Button Preview" subtitle="Zero-JavaScript HTML checkout trigger">
              <div className="flex items-center justify-center rounded-2xl border border-dashed border-[#00674F]/30 bg-[var(--bg-subtle)] p-12">
                <button
                  type="button"
                  onClick={() =>
                    pushToast({
                      variant: 'info',
                      title: 'Preview Triggered',
                      message: `Checkout preview for $${amount} in ${assetCode}`,
                    })
                  }
                  className="rounded-xl px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: buttonColor }}
                >
                  {label} — ${amount}
                </button>
              </div>
            </Card>

            <Card
              title="Generated HTML Code"
              action={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => void copySnippet()}
                  leftIcon={copied ? <Check className="h-3.5 w-3.5 text-[#19B77A]" /> : <Copy className="h-3.5 w-3.5" />}
                >
                  {copied ? 'Copied' : 'Copy HTML'}
                </Button>
              }
            >
              <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-[#05231C] p-5 text-xs leading-relaxed text-[#E3F3ED]">
                <code>{htmlSnippet}</code>
              </pre>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-[#05231C] px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">Problem Solved</h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
              Static marketing sites and pricing tables often lack backend servers. Payment Buttons
              turn any static HTML page into a crypto checkout entry point in seconds.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">How the Flow Works</h3>
            <ul className="mt-3 space-y-2 text-xs text-[#D6EEE5]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                <span>Visitor clicks the embedded HTML button on your site</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                <span>CREXENA hosted checkout locks the live rate and settles to your ledger</span>
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">Integration &amp; Next Steps</h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
              Paste the snippet into Webflow, WordPress, documentation sites, or SaaS pricing cards, or
              upgrade to{' '}
              <Link to="/docs/integrations" className="font-bold text-[#94DFC2] hover:underline">
                Integration Guides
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
        title="Payment Buttons FAQ"
        subtitle="Embedding zero-dependency checkout buttons in static and dynamic sites."
        items={buttonFaqs}
      />

      <PublicCtaBand />
    </div>
  );
}
