import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Code2, ExternalLink, RefreshCw, Terminal, Webhook } from 'lucide-react';
import { fetchSystemHealth } from '../../services/api';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { CodeShowcaseTabs } from '../../components/public/CodeShowcaseTabs';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Badge, Button, Card } from '../../components/ui';

const endpointsReference = [
  {
    id: 'health',
    method: 'GET',
    path: '/api/v1/health',
    auth: 'Public',
    summary: 'Verify Express API availability, gatewayMode (SANDBOX/LIVE), and PostgreSQL latency.',
    sampleResponse: `{
  "success": true,
  "data": {
    "service": "paynode-backend",
    "gatewayMode": "SANDBOX",
    "database": { "engine": "postgresql", "connected": true, "latencyMs": 12 }
  }
}`,
  },
  {
    id: 'currencies',
    method: 'GET',
    path: '/api/v1/public/currencies',
    auth: 'Public',
    summary: 'List active network-scoped assets, min/max payment & payout limits, fees, and latest USD exchange rates.',
    sampleResponse: `{
  "success": true,
  "data": [
    {
      "assetCode": "USDT_TRC20",
      "network": { "code": "TRX", "requiredConfirmations": 19 },
      "platformFeePercent": "0.5",
      "rateUsd": "1"
    }
  ]
}`,
  },
  {
    id: 'auth-login',
    method: 'POST',
    path: '/api/v1/auth/login',
    auth: 'Public (Rate Limited)',
    summary: 'Authenticate merchant credentials; returns JWT accessToken + rotating refreshToken (or 2FA challengeToken).',
    sampleResponse: `{
  "success": true,
  "data": {
    "requiresTwoFactor": false,
    "accessToken": "eyJhbGciOi...",
    "refreshToken": "rotating-refresh-token"
  }
}`,
  },
  {
    id: 'contact',
    method: 'POST',
    path: '/api/v1/public/contact',
    auth: 'Public',
    summary: 'Persist validated enterprise or onboarding inquiries to PostgreSQL contact_inquiries.',
    sampleResponse: `{
  "success": true,
  "data": {
    "id": "uuid",
    "status": "NEW"
  }
}`,
  },
];

const developerTopics = [
  {
    title: 'Getting Started & Account Creation',
    body: 'Register an account via /auth/register (POST /api/v1/auth/register) and configure optional TOTP 2FA inside /dashboard/security.',
  },
  {
    title: 'API Authentication & Key Management',
    body: 'Dashboard & user endpoints use Bearer JWT access tokens (15m) with rotating refresh tokens. Merchant X-API-Key authentication (SHA-256 hashed in api_keys) and CORS allowlisting are configured for server-to-server integration.',
  },
  {
    title: 'Payment Requests, Statuses & Lifecycle',
    body: 'Orders follow a validated 9-state lifecycle (WAITING, CONFIRMING, CONFIRMED, SENDING, PARTIALLY_PAID, FINISHED, EXPIRED, FAILED, REFUNDED) backed by double-entry ledger postings.',
  },
  {
    title: 'Idempotency & Error Envelopes',
    body: 'CORS permits Idempotency-Key headers for safe retries. Errors return a consistent JSON envelope: { "success": false, "error": { "code": "...", "message": "..." } }.',
  },
  {
    title: 'Webhook Signature Verification',
    body: 'Outbound webhook designs compute HMAC-SHA256 over "${timestamp}.${rawBody}" and enforce timestamp replay tolerance windows.',
  },
  {
    title: 'Sandbox vs Production Integration',
    body: 'Default SANDBOX mode isolates simulated feeds and ledger accounts. LIVE mode requires completed merchant KYC and encrypted provider_configurations.',
  },
];

export function DocsPage(): JSX.Element {
  const [selectedId, setSelectedId] = useState(endpointsReference[0].id);
  const activeEndpoint =
    endpointsReference.find((e) => e.id === selectedId) ?? endpointsReference[0];

  const healthQuery = useQuery({
    queryKey: ['docs-health-check'],
    queryFn: fetchSystemHealth,
    retry: 1,
  });

  return (
    <div>
      <PageSeo
        title="Developer Documentation — APIs, Guides, Webhooks & Sandbox"
        description="CREXENA developer documentation covering getting started, authentication, live /api/v1 endpoints, payment lifecycle, webhooks, idempotency, and sandbox testing."
        path="/docs"
      />

      <PageHeroBanner
        badge="Documentation Hub"
        title="CREXENA Developer Documentation &amp; API Guides"
        description="Explore verified /api/v1 endpoints, authentication flows, payment lifecycle specifications, HMAC-SHA256 webhook verification, and SANDBOX testing guides."
        primaryCtaLabel="Open API Reference"
        primaryCtaTo="/docs/api"
        secondaryCtaLabel="Sandbox Environment"
        secondaryCtaTo="/docs/sandbox"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Sub-page navigation cards */}
        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: 'API Reference', desc: 'Implemented /api/v1 endpoints, schemas & error codes.', to: '/docs/api', icon: Code2 },
            { title: 'Integration Guides', desc: 'Links, HTML buttons, widgets & REST workflows.', to: '/docs/integrations', icon: BookOpen },
            { title: 'Webhooks', desc: 'HMAC-SHA256 verification & replay protection.', to: '/docs/webhooks', icon: Webhook },
            { title: 'Sandbox Environment', desc: 'SANDBOX vs LIVE isolation & health probe.', to: '/docs/sandbox', icon: Terminal },
          ].map((docCard) => {
            const Icon = docCard.icon;
            return (
              <Link
                key={docCard.to}
                to={docCard.to}
                className="group rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-[0_10px_24px_-18px_rgba(5,35,28,0.18)] transition-all hover:-translate-y-0.5 hover:border-[#00674F]/50 hover:bg-[var(--bg-subtle)]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#00674F]/10 text-[var(--brand-text)] dark:bg-[#19B77A]/15">
                    <Icon className="h-4 w-4" />
                  </span>
                  <ArrowRight className="h-4 w-4 text-[var(--brand-text)] transition-transform group-hover:translate-x-0.5" />
                </div>
                <div className="mt-3 text-sm font-extrabold text-[var(--text-primary)]">
                  {docCard.title}
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{docCard.desc}</p>
              </Link>
            );
          })}
        </div>

        {/* Live Health + Swagger */}
        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card
            title="Live API Health Probe"
            action={
              <Button
                variant="outline"
                size="sm"
                leftIcon={
                  <RefreshCw className={`h-3.5 w-3.5 ${healthQuery.isFetching ? 'animate-spin' : ''}`} />
                }
                onClick={() => void healthQuery.refetch()}
              >
                Ping /health
              </Button>
            }
          >
            {healthQuery.data ? (
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <img src="/icons/svgl/postgresql.svg" alt="PostgreSQL" className="h-5 w-5 shrink-0" />
                <Badge variant="success">HTTP 200 OK</Badge>
                <span>Mode: {healthQuery.data.data.gatewayMode}</span>
                <span>DB Latency: {healthQuery.data.data.database.latencyMs}ms</span>
              </div>
            ) : (
              <span className="text-xs text-[var(--text-muted)]">Checking backend...</span>
            )}
          </Card>

          <Card
            title={
              <span className="inline-flex items-center gap-2">
                <img src="/icons/svgl/swagger.svg" alt="Swagger OpenAPI" className="h-5 w-5 shrink-0" />
                <span>OpenAPI 3.0 / Swagger Spec</span>
              </span>
            }
            subtitle="Interactive schema documentation"
          >
            <a
              href="/api/docs"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#00674F] bg-[#00674F] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#00523E]"
            >
              <span>Open Swagger UI (/api/docs)</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Card>
        </div>

        {/* Core Technical Topics */}
        <div className="mb-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {developerTopics.map((topic) => (
            <Card key={topic.title} title={topic.title}>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{topic.body}</p>
            </Card>
          ))}
        </div>

        {/* Interactive Endpoint Preview + Code Tabs */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-4">
            {endpointsReference.map((ep) => (
              <button
                key={ep.id}
                type="button"
                onClick={() => setSelectedId(ep.id)}
                className={`w-full rounded-xl border p-4 text-left transition-all ${
                  ep.id === activeEndpoint.id
                    ? 'border-[#00674F] bg-[var(--bg-subtle)] ring-2 ring-[#00674F]/15'
                    : 'border-[var(--border-color)] bg-[var(--bg-surface)] hover:border-[#00674F]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={ep.method === 'GET' ? 'info' : 'success'}>{ep.method}</Badge>
                  <span className="text-[10px] font-bold uppercase text-[var(--text-muted)]">
                    {ep.auth}
                  </span>
                </div>
                <div className="mt-2 text-xs font-bold text-[var(--text-primary)]">{ep.path}</div>
              </button>
            ))}
          </div>

          <div className="space-y-6 lg:col-span-8">
            <Card title={activeEndpoint.path} subtitle={activeEndpoint.summary}>
              <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-[#05231C] p-5 text-xs leading-relaxed text-[#E3F3ED]">
                <code>{activeEndpoint.sampleResponse}</code>
              </pre>
            </Card>

            <CodeShowcaseTabs />
          </div>
        </div>
      </section>

      <PublicCtaBand />
    </div>
  );
}
