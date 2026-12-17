import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Code2, KeyRound, Layers, Terminal } from 'lucide-react';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { CodeShowcaseTabs } from '../../components/public/CodeShowcaseTabs';
import { PageFaqSection } from '../../components/public/PageFaqSection';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Badge, Button, Card } from '../../components/ui';

const integrationFaqs = [
  {
    question: 'Which integration path requires the least engineering work?',
    answer:
      'Payment Links and Payment Invoices require no frontend code. Embeddable HTML Payment Buttons require pasting a static anchor tag, whereas Payment Widgets and REST API workflows integrate directly into web applications.',
  },
  {
    question: 'How should client applications handle network timeouts on mutation endpoints?',
    answer:
      'CREXENA CORS configuration permits Idempotency-Key headers alongside Authorization and X-API-Key. Store unique idempotency keys per checkout attempt so retries do not create duplicate orders once Phase 6 payment endpoints are enabled.',
  },
  {
    question: 'Can we query live currency rates and confirmation counts before building checkout UI?',
    answer:
      'Yes. GET /api/v1/public/currencies is live right now and returns every active network-scoped currency, min/max limits, fixed payout fees, confirmation thresholds, and latest USD rate from PostgreSQL.',
  },
];

export function DocsIntegrationsPage(): JSX.Element {
  return (
    <div>
      <PageSeo
        title="Integration Guides — REST API, Buttons, Widgets & Links"
        description="Step-by-step CREXENA integration workflows covering account onboarding, live currency queries, embeddable HTML buttons, widgets, and idempotency."
        path="/docs/integrations"
      />

      <PageHeroBanner
        badge="Integration Guides"
        title="Choose the Right CREXENA Integration Model"
        description="Connect websites, SaaS platforms, or retail browsers using hosted links, drop-in HTML buttons, embeddable widgets, or the /api/v1 REST interface."
        primaryCtaLabel="Explore API Reference"
        primaryCtaTo="/docs/api"
        secondaryCtaLabel="Sandbox Environment"
        secondaryCtaTo="/docs/sandbox"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card
            title="1. Hosted Links &amp; Invoices"
            subtitle="Zero frontend code"
            action={<Badge variant="success">NO-CODE</Badge>}
          >
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              Create Payment Links or sequential INV-series invoices and share the hosted URL. Ideal
              for agencies, B2B billing, and nonprofit campaigns.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
              <Link to="/products/payment-links" className="text-[var(--brand-text)] hover:underline">
                Payment Links →
              </Link>
              <Link to="/solutions/invoices" className="text-[var(--brand-text)] hover:underline">
                Invoices →
              </Link>
            </div>
          </Card>

          <Card
            title="2. HTML Buttons &amp; Widgets"
            subtitle="Drop-in storefront components"
            action={<Badge variant="info">LOW-CODE</Badge>}
          >
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              Configure button colors and fixed fiat amounts or embed a Light/Dark multi-asset
              checkout widget directly inside product pages.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
              <Link to="/solutions/payment-buttons" className="text-[var(--brand-text)] hover:underline">
                Buttons →
              </Link>
              <Link to="/solutions/payment-widgets" className="text-[var(--brand-text)] hover:underline">
                Widgets →
              </Link>
            </div>
          </Card>

          <Card
            title="3. Backend REST API"
            subtitle="Full programmatic control"
            action={<Badge variant="sandbox">API v1</Badge>}
          >
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              Authenticate with JWT / X-API-Key headers, query live PostgreSQL currencies, enforce
              Idempotency-Key headers, and verify HMAC-SHA256 webhooks.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
              <Link to="/docs/api" className="text-[var(--brand-text)] hover:underline">
                API Reference →
              </Link>
              <Link to="/docs/webhooks" className="text-[var(--brand-text)] hover:underline">
                Webhooks →
              </Link>
            </div>
          </Card>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
              Step-by-Step Onboarding Checklist
            </h2>
            <div className="space-y-3 text-xs">
              {[
                {
                  icon: KeyRound,
                  title: 'Create Account & Enable 2FA',
                  text: 'Register at /auth/register and configure optional TOTP two-factor authentication under /dashboard/security.',
                },
                {
                  icon: Layers,
                  title: 'Fetch Active Currencies & Networks',
                  text: 'Call GET /api/v1/public/currencies to inspect exact assetCode values (e.g. USDT_TRC20 vs USDT_ERC20), limits, and confirmation counts.',
                },
                {
                  icon: Terminal,
                  title: 'Verify Connectivity in Sandbox',
                  text: 'Poll GET /api/v1/health to confirm PostgreSQL connectivity and gatewayMode === "SANDBOX" before live deployment.',
                },
                {
                  icon: Code2,
                  title: 'Prepare Production KYC & Keys',
                  text: 'Production LIVE mode requires verified merchant KYC and encrypted provider credentials stored server-side.',
                },
              ].map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-[0_10px_24px_-18px_rgba(5,35,28,0.18)]"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#00674F]/10 text-[var(--brand-text)] dark:bg-[#19B77A]/15">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="font-bold text-[var(--text-primary)]">{step.title}</div>
                      <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">{step.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <CodeShowcaseTabs />
            <Card title="CORS &amp; Request Headers Configured on Backend">
              <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#19B77A]" />
                  <span>
                    <strong className="text-[var(--text-primary)]">Authorization:</strong> Bearer JWT
                    for dashboard and user session routes
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#19B77A]" />
                  <span>
                    <strong className="text-[var(--text-primary)]">X-API-Key:</strong> Merchant API
                    key header enabled in backend CORS allowlist
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#19B77A]" />
                  <span>
                    <strong className="text-[var(--text-primary)]">Idempotency-Key:</strong>{' '}
                    Safe retry deduplication header enabled in backend CORS allowlist
                  </span>
                </li>
              </ul>
              <Link to="/auth/register" className="mt-4 inline-block">
                <Button variant="primary" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                  Create Sandbox Account
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      <PageFaqSection
        title="Integration FAQ"
        subtitle="Practical details for frontend and backend teams integrating CREXENA."
        items={integrationFaqs}
      />

      <PublicCtaBand />
    </div>
  );
}
