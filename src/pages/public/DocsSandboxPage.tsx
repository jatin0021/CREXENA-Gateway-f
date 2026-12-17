import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, RefreshCw, ShieldAlert } from 'lucide-react';
import { fetchPublicStats, fetchSystemHealth } from '../../services/api';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PageFaqSection } from '../../components/public/PageFaqSection';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Badge, Button, Card } from '../../components/ui';

const sandboxFaqs = [
  {
    question: 'Is SANDBOX mode free to use?',
    answer:
      'Yes. Platform configuration defaults to SANDBOX mode with no monthly fees, allowing engineering teams to verify authentication, currency metadata, and UI integration without moving real cryptocurrency.',
  },
  {
    question: 'How does CREXENA separate SANDBOX and LIVE ledger records?',
    answer:
      'Every ledger account, provider configuration, and payment order carries an explicit GatewayMode enum (SANDBOX or LIVE) in PostgreSQL so simulated sandbox activity never mixes with live merchant balances.',
  },
  {
    question: 'What is required before switching a merchant to LIVE mode?',
    answer:
      'Platform settings enforce kyc.required_for_live = true alongside verified encrypted provider credentials in provider_configurations.',
  },
];

export function DocsSandboxPage(): JSX.Element {
  const healthQuery = useQuery({
    queryKey: ['sandbox-health-probe'],
    queryFn: fetchSystemHealth,
    retry: 1,
  });

  const statsQuery = useQuery({
    queryKey: ['sandbox-stats-probe'],
    queryFn: fetchPublicStats,
    retry: 1,
  });

  return (
    <div>
      <PageSeo
        title="Sandbox Environment — Safe Testing vs Production Mode"
        description="Understand CREXENA SANDBOX vs LIVE isolation, live backend health probing, encrypted provider separation, and pre-production testing checklists."
        path="/docs/sandbox"
      />

      <PageHeroBanner
        badge="Sandbox Environment"
        title="Test End-to-End Without Mainnet Risk in SANDBOX Mode"
        description="CREXENA defaults to SANDBOX mode backed by real PostgreSQL schemas, allowing teams to inspect currency feeds, test authentication, and validate flows before LIVE activation."
        primaryCtaLabel="Create Sandbox Account"
        primaryCtaTo="/auth/register"
        secondaryCtaLabel="Read API Reference"
        secondaryCtaTo="/docs/api"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card
            title="Live Backend Environment Probe"
            subtitle="Reads directly from GET /api/v1/health"
            action={
              <Button
                variant="outline"
                size="sm"
                leftIcon={
                  <RefreshCw className={`h-3.5 w-3.5 ${healthQuery.isFetching ? 'animate-spin' : ''}`} />
                }
                onClick={() => void healthQuery.refetch()}
              >
                Refresh
              </Button>
            }
          >
            {healthQuery.data ? (
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <Badge variant="sandbox">{healthQuery.data.data.gatewayMode}</Badge>
                  <Badge variant="success">PostgreSQL Connected</Badge>
                </div>
                <div className="text-[var(--text-secondary)]">
                  Environment: <strong className="text-[var(--text-primary)]">{healthQuery.data.data.environment}</strong>{' '}
                  · DB Latency: <strong className="text-[var(--text-primary)]">{healthQuery.data.data.database.latencyMs}ms</strong>
                </div>
              </div>
            ) : (
              <div className="text-xs text-[var(--text-muted)]">
                Start the backend API on port 5000 to probe live SANDBOX/LIVE status.
              </div>
            )}
          </Card>

          <Card
            title="Active PostgreSQL Catalog Counts"
            subtitle="Reads directly from GET /api/v1/public/stats"
            action={
              <img src="/icons/svgl/postgresql.svg" alt="PostgreSQL" className="h-5 w-5 shrink-0" />
            }
          >
            {statsQuery.data ? (
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-4 text-center">
                  <div className="text-[var(--text-muted)]">Networks</div>
                  <div className="mt-1 text-xl font-extrabold text-[var(--text-primary)]">
                    {statsQuery.data.supportedNetworks}
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-4 text-center">
                  <div className="text-[var(--text-muted)]">Currencies</div>
                  <div className="mt-1 text-xl font-extrabold text-[var(--text-primary)]">
                    {statsQuery.data.supportedCurrencies}
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-4 text-center">
                  <div className="text-[var(--text-muted)]">Fee %</div>
                  <div className="mt-1 text-xl font-extrabold text-[var(--brand-text)]">
                    {Number.parseFloat(statsQuery.data.defaultPlatformFeePercent).toFixed(2)}%
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-xs text-[var(--text-muted)]">Loading platform capability metrics...</div>
            )}
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card title="SANDBOX Mode" action={<Badge variant="sandbox">SANDBOX</Badge>}>
            <ul className="space-y-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                <span>Uses simulated provider adapter and <code className="font-bold">SANDBOX_FEED</code> exchange rates.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                <span>Creates isolated <code className="font-bold">SANDBOX</code> ledger accounts separate from live accounting.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                <span>Allows QA testing of registration, email verification, 2FA, and currency queries immediately.</span>
              </li>
            </ul>
          </Card>

          <Card title="Production (LIVE) Mode" action={<Badge variant="info">KYC + PROVIDER</Badge>}>
            <ul className="space-y-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              <li className="flex items-start gap-2">
                <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-text)]" />
                <span>Requires verified merchant KYC (<code className="font-bold">kyc.required_for_live</code>).</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-text)]" />
                <span>Requires active AES-256-GCM encrypted live provider credentials configured by platform admins.</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-text)]" />
                <span>Enforces network confirmation thresholds and TOTP 2FA maker-checker payout approvals.</span>
              </li>
            </ul>
            <Link
              to="/currencies/networks"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-text)] hover:underline"
            >
              <span>Inspect Testnet &amp; Confirmation Metadata</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Card>
        </div>
      </section>

      <PageFaqSection
        title="Sandbox Environment FAQ"
        subtitle="Common questions about transitioning from sandbox testing to production."
        items={sandboxFaqs}
      />

      <PublicCtaBand />
    </div>
  );
}
