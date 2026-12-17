import { useState } from 'react';
import { Calendar, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PageFaqSection } from '../../components/public/PageFaqSection';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Badge, Button, Card, Input } from '../../components/ui';

const subscriptionFaqs = [
  {
    question: 'Why does CREXENA use INVOICE_APPROVAL instead of silent auto-debits?',
    answer:
      'Cryptocurrency wallets are push-based: only the wallet holder can sign a transfer. CREXENA generates scheduled renewal invoices for explicit customer approval rather than making misleading claims about automated wallet pulls.',
  },
  {
    question: 'Which subscription statuses are tracked?',
    answer:
      'CREXENA models ACTIVE, PAST_DUE, PAUSED, CANCELLED, and EXPIRED subscription states tied to customer-authorized invoice settlements.',
  },
];

export function SolutionSubscriptionsPage(): JSX.Element {
  const [planName, setPlanName] = useState('Growth Merchant Plan');
  const [monthlyPrice, setMonthlyPrice] = useState('79.00');
  const [interval, setInterval] = useState<'MONTHLY' | 'YEARLY'>('MONTHLY');

  const baseMonthly = Math.max(1, Number.parseFloat(monthlyPrice) || 0);
  const billedAmount = interval === 'YEARLY' ? baseMonthly * 12 * 0.9 : baseMonthly;

  return (
    <div>
      <PageSeo
        title="Recurring Payments & Crypto Subscriptions"
        description="Run monthly and yearly cryptocurrency subscription schedules transparently through customer-authorized renewal invoices (INVOICE_APPROVAL) on CREXENA."
        path="/solutions/subscriptions"
      />

      <PageHeroBanner
        badge="Recurring Payments"
        title="Transparent Crypto Subscriptions via Customer-Authorized Invoices"
        description="Manage Monthly and Yearly billing schedules cleanly without misrepresenting push-only crypto wallets as unauthorized auto-debit accounts."
        primaryCtaLabel="Get Started"
        primaryCtaTo="/auth/register"
        secondaryCtaLabel="Explore SaaS Solution"
        secondaryCtaTo="/solutions/saas"
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Card title="Subscription Plan Simulator" subtitle="Compare Monthly vs Yearly invoice schedules">
              <div className="space-y-4">
                <Input
                  label="Plan Name"
                  value={planName}
                  onChange={(e) => setPlanName(e.target.value)}
                />
                <Input
                  label="Monthly Base Price (USD)"
                  type="number"
                  min="1"
                  value={monthlyPrice}
                  onChange={(e) => setMonthlyPrice(e.target.value)}
                />
                <div>
                  <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Billing Interval
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {(['MONTHLY', 'YEARLY'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setInterval(mode)}
                        className={`rounded-xl border py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                          interval === mode
                            ? 'border-[#00674F] bg-[#00674F] text-white shadow-sm'
                            : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[#00674F]/40'
                        }`}
                      >
                        {mode === 'YEARLY' ? 'YEARLY (10% Savings)' : 'MONTHLY'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-6">
            <Card
              title={planName || 'Subscription Plan'}
              subtitle="Authorization Mode: INVOICE_APPROVAL"
              action={<Badge variant="success">{interval}</Badge>}
            >
              <div className="flex items-baseline justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-4">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">Scheduled Invoice Total</span>
                <span className="text-3xl font-extrabold text-[var(--brand-text)]">
                  ${billedAmount.toFixed(2)} USD
                </span>
              </div>

              <ul className="mt-5 space-y-3 text-xs text-[var(--text-secondary)]">
                <li className="flex items-center gap-2.5">
                  <Calendar className="h-4 w-4 text-[var(--brand-text)]" />
                  <span>Generates renewal invoice prior to each period end date.</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#19B77A]" />
                  <span>Supports ACTIVE, PAST_DUE, PAUSED, CANCELLED, and EXPIRED states.</span>
                </li>
                <li className="flex items-start gap-2.5 rounded-xl border border-[#00674F]/20 bg-[#00674F]/5 p-3.5 dark:bg-[#19B77A]/10">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-text)]" />
                  <span>
                    Crypto wallets require explicit customer signature per transfer; CREXENA never
                    claims silent wallet auto-debits.
                  </span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-[#05231C] px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
              How Merchants Use Subscriptions
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
              Define recurring monthly or yearly plan pricing, enroll customers, and issue renewal
              invoices automatically ahead of each billing boundary.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">Use Cases</h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
              Ideal for SaaS tiers, developer API plans, digital memberships, and annual retainer
              contracts. See{' '}
              <Link to="/solutions/saas" className="font-bold text-[#94DFC2] hover:underline">
                SaaS &amp; Technology
              </Link>
              .
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0A3027] p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">Start Billing</h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D6EEE5]">
              Pair recurring cycles with formal{' '}
              <Link to="/solutions/invoices" className="font-bold text-[#94DFC2] hover:underline">
                Payment Invoices
              </Link>{' '}
              inside your merchant account.
            </p>
            <Link to="/auth/register" className="mt-4 inline-block">
              <Button variant="primary" size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </section>

      <PageFaqSection
        title="Recurring Payments FAQ"
        subtitle="Understanding push-based crypto renewals and invoice approval."
        items={subscriptionFaqs}
      />

      <PublicCtaBand />
    </div>
  );
}
