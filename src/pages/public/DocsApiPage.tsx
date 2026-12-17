import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Badge, Card } from '../../components/ui';

interface EndpointDoc {
  id: string;
  group: 'System & Public' | 'Authentication & 2FA' | 'User & Admin';
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  path: string;
  auth: string;
  summary: string;
  requestSample: string;
  responseSample: string;
}

const implementedEndpoints: EndpointDoc[] = [
  {
    id: 'health',
    group: 'System & Public',
    method: 'GET',
    path: '/api/v1/health',
    auth: 'Public',
    summary: 'Returns Express service status, gatewayMode (SANDBOX or LIVE), uptime, and PostgreSQL connectivity latency.',
    requestSample: 'GET /api/v1/health',
    responseSample: `{
  "success": true,
  "data": {
    "service": "paynode-backend",
    "version": "1.0.0",
    "environment": "development",
    "gatewayMode": "SANDBOX",
    "timestamp": "2026-12-16T04:00:00.000Z",
    "uptimeSeconds": 142,
    "database": { "engine": "postgresql", "connected": true, "latencyMs": 12 }
  }
}`,
  },
  {
    id: 'public-currencies',
    group: 'System & Public',
    method: 'GET',
    path: '/api/v1/public/currencies',
    auth: 'Public',
    summary: 'Lists active network-scoped currencies, min/max payment & payout limits, fixed payout fees, platform fee %, and latest USD rates. Supports ?network=, ?search=, and ?payoutEnabled=true|false.',
    requestSample: 'GET /api/v1/public/currencies?network=TRX&payoutEnabled=true',
    responseSample: `{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "symbol": "USDT",
      "assetCode": "USDT_TRC20",
      "name": "Tether USD (TRC20)",
      "decimals": 6,
      "minPaymentAmount": "5",
      "maxPaymentAmount": "250000",
      "minPayoutAmount": "10",
      "payoutFeeFixed": "1",
      "platformFeePercent": "0.5",
      "isPayoutEnabled": true,
      "network": { "code": "TRX", "name": "Tron (TRC20)", "requiredConfirmations": 19, "isTestnetSupported": false },
      "rateUsd": "1",
      "rateSource": "SANDBOX_FEED"
    }
  ]
}`,
  },
  {
    id: 'public-stats',
    group: 'System & Public',
    method: 'GET',
    path: '/api/v1/public/stats',
    auth: 'Public',
    summary: 'Returns live PostgreSQL counts for active networks, currencies, payment orders, gatewayMode, and defaultPlatformFeePercent.',
    requestSample: 'GET /api/v1/public/stats',
    responseSample: `{
  "success": true,
  "data": {
    "supportedNetworks": 8,
    "supportedCurrencies": 14,
    "paymentOrdersCount": 0,
    "gatewayMode": "SANDBOX",
    "defaultPlatformFeePercent": "0.5000"
  }
}`,
  },
  {
    id: 'public-contact',
    group: 'System & Public',
    method: 'POST',
    path: '/api/v1/public/contact',
    auth: 'Public',
    summary: 'Validates inquiry fields with Zod and persists them to PostgreSQL contact_inquiries.',
    requestSample: `{
  "name": "Jordan Patel",
  "email": "jordan@company.io",
  "company": "Atlas Commerce",
  "subject": "Enterprise Onboarding",
  "message": "Integrating USDT_TRC20 and BTC settlement flows."
}`,
    responseSample: `{
  "success": true,
  "data": {
    "id": "uuid",
    "status": "NEW",
    "createdAt": "2026-12-16T04:05:00.000Z",
    "message": "Your inquiry has been recorded. Our engineering team will respond shortly."
  }
}`,
  },
  {
    id: 'auth-register',
    group: 'Authentication & 2FA',
    method: 'POST',
    path: '/api/v1/auth/register',
    auth: 'Public (Rate Limited)',
    summary: 'Registers a merchant account (bcrypt cost 12 password policy) and activates SANDBOX access immediately.',
    requestSample: `{
  "email": "alex@company.com",
  "password": "StrongPassword123",
  "fullName": "Alex Mercer",
  "companyName": "Nordic Cloud Commerce Ltd."
}`,
    responseSample: `{
  "success": true,
  "data": {
    "userId": "uuid",
    "email": "alex@company.com",
    "status": "ACTIVE",
    "message": "Registration successful. You may now sign in."
  }
}`,
  },
  {
    id: 'auth-login',
    group: 'Authentication & 2FA',
    method: 'POST',
    path: '/api/v1/auth/login',
    auth: 'Public (Rate Limited)',
    summary: 'Authenticates credentials and returns JWT accessToken + rotating refreshToken (or a 2FA challengeToken when TOTP is enabled).',
    requestSample: `{
  "email": "merchant@paynode.io",
  "password": "YourPassword123"
}`,
    responseSample: `{
  "success": true,
  "data": {
    "requiresTwoFactor": false,
    "accessToken": "eyJhbGciOi...",
    "refreshToken": "rotating-refresh-token",
    "user": { "id": "uuid", "email": "merchant@paynode.io", "roles": ["CUSTOMER"] }
  }
}`,
  },
  {
    id: 'auth-refresh',
    group: 'Authentication & 2FA',
    method: 'POST',
    path: '/api/v1/auth/refresh',
    auth: 'Refresh Token',
    summary: 'Rotates refresh tokens and revokes the entire session family if token reuse is detected.',
    requestSample: `{
  "refreshToken": "current-refresh-token"
}`,
    responseSample: `{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOi...",
    "refreshToken": "new-rotating-refresh-token"
  }
}`,
  },
  {
    id: 'auth-me',
    group: 'Authentication & 2FA',
    method: 'GET',
    path: '/api/v1/auth/me',
    auth: 'Bearer JWT',
    summary: 'Returns the authenticated user, RBAC roles, permissions, 2FA flag, and profile.',
    requestSample: 'Authorization: Bearer <accessToken>',
    responseSample: `{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "merchant@paynode.io",
    "kycStatus": "VERIFIED",
    "twoFactorEnabled": false,
    "roles": ["CUSTOMER"]
  }
}`,
  },
  {
    id: 'users-profile',
    group: 'User & Admin',
    method: 'PATCH',
    path: '/api/v1/users/profile',
    auth: 'Bearer JWT',
    summary: 'Updates fullName, companyName, websiteUrl, countryCode, defaultFiatCurrency (USD|EUR|GBP), and timezone.',
    requestSample: `{
  "companyName": "Nordic Cloud Commerce Ltd.",
  "defaultFiatCurrency": "USD",
  "timezone": "UTC"
}`,
    responseSample: `{
  "success": true,
  "data": {
    "id": "uuid",
    "profile": { "companyName": "Nordic Cloud Commerce Ltd.", "defaultFiatCurrency": "USD" }
  }
}`,
  },
  {
    id: 'admin-overview',
    group: 'User & Admin',
    method: 'GET',
    path: '/api/v1/admin/security/overview',
    auth: 'Bearer JWT + RBAC',
    summary: 'Requires SUPER_ADMIN, ADMIN, FINANCE, or SUPPORT role; returns user counts, active sessions, and recent audit logs.',
    requestSample: 'GET /api/v1/admin/security/overview',
    responseSample: `{
  "success": true,
  "data": {
    "totalUsers": 3,
    "activeUsers": 3,
    "activeSessions": 1,
    "recentAudits": []
  }
}`,
  },
];

export function DocsApiPage(): JSX.Element {
  const [selectedId, setSelectedId] = useState(implementedEndpoints[0].id);
  const active =
    implementedEndpoints.find((e) => e.id === selectedId) ?? implementedEndpoints[0];

  return (
    <div>
      <PageSeo
        title="API Reference — Verified /api/v1 Endpoints"
        description="Inspect CREXENA implemented /api/v1 REST endpoints, JWT & 2FA authentication, public currency feeds, error envelopes, and Swagger OpenAPI specs."
        path="/docs/api"
      />

      <PageHeroBanner
        badge="API Reference"
        title="Implemented REST API v1 Endpoints & Schemas"
        description="Every endpoint documented below corresponds directly to the Express routes mounted in backend/src/app.ts, along with exact Zod request rules and JSON envelopes."
        primaryCtaLabel="Integration Guides"
        primaryCtaTo="/docs/integrations"
        secondaryCtaLabel="Back to Documentation Hub"
        secondaryCtaTo="/docs"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-[0_14px_34px_-24px_rgba(5,35,28,0.2)]">
          <div className="flex items-center gap-3.5">
            <img src="/icons/svgl/swagger.svg" alt="OpenAPI Swagger" className="h-8 w-8 shrink-0" />
            <div>
              <div className="text-sm font-extrabold text-[var(--text-primary)]">
                OpenAPI 3.0.3 Swagger Specification
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Base path <code className="font-bold">/api/v1</code> · Allowed headers:{' '}
                <code className="font-bold">Content-Type, Authorization, X-API-Key, Idempotency-Key</code>
              </p>
            </div>
          </div>
          <a
            href="/api/docs"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#00674F] bg-[#00674F] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#00523E]"
          >
            <span>Open Swagger UI (/api/docs)</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-5">
            {implementedEndpoints.map((ep) => (
              <button
                key={ep.id}
                type="button"
                onClick={() => setSelectedId(ep.id)}
                className={`w-full rounded-xl border p-4 text-left transition-all ${
                  ep.id === active.id
                    ? 'border-[#00674F] bg-[var(--bg-subtle)] ring-2 ring-[#00674F]/15'
                    : 'border-[var(--border-color)] bg-[var(--bg-surface)] hover:border-[#00674F]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge variant={ep.method === 'GET' ? 'info' : 'success'}>{ep.method}</Badge>
                    <span className="text-xs font-bold text-[var(--text-primary)]">{ep.path}</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase text-[var(--text-muted)]">
                    {ep.auth}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="space-y-6 lg:col-span-7">
            <Card
              title={`${active.method} ${active.path}`}
              subtitle={active.summary}
              action={<Badge variant="success">IMPLEMENTED</Badge>}
            >
              <div className="space-y-4">
                <div>
                  <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Request / Header Format
                  </div>
                  <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-[#05231C] p-5 text-xs leading-relaxed text-[#E3F3ED]">
                    <code>{active.requestSample}</code>
                  </pre>
                </div>
                <div>
                  <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    JSON Response Structure
                  </div>
                  <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-[#05231C] p-5 text-xs leading-relaxed text-[#E3F3ED]">
                    <code>{active.responseSample}</code>
                  </pre>
                </div>
              </div>
            </Card>

            <Card title="Standard Error Envelope &amp; Rate Limiting">
              <div className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
                <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-[#05231C] p-4 text-[#E3F3ED]">
                  <code>{`{
  "success": false,
  "error": {
    "code": "ROUTE_NOT_FOUND",
    "message": "API endpoint not found"
  }
}`}</code>
                </pre>
                <div className="space-y-2 text-[var(--text-secondary)]">
                  <p>
                    <strong className="text-[var(--text-primary)]">Global Limiter:</strong> 300
                    requests per 15-minute window (<code className="font-bold">RATE_LIMIT_EXCEEDED</code>).
                  </p>
                  <p>
                    <strong className="text-[var(--text-primary)]">Auth Limiters:</strong> Dedicated
                    limiters guard registration, login, and password recovery routes.
                  </p>
                  <p>
                    <strong className="text-[var(--text-primary)]">Payment Engine Modules:</strong>{' '}
                    Merchant payment-order &amp; payout routes are specified in{' '}
                    <Link to="/docs" className="font-bold text-[var(--brand-text)] hover:underline">
                      Phase 6–7 Architecture
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <PublicCtaBand />
    </div>
  );
}
