import { KeyRound, RefreshCw, ShieldCheck, Webhook } from 'lucide-react';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { CodeShowcaseTabs } from '../../components/public/CodeShowcaseTabs';
import { PageFaqSection } from '../../components/public/PageFaqSection';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Card } from '../../components/ui';

const apiFaqs = [
  {
    question: 'Which API endpoints are currently live for immediate integration?',
    answer:
      'Service health (/api/v1/health), live currency & exchange rate queries (/api/v1/public/currencies), platform stats (/api/v1/public/stats), contact inquiries (/api/v1/public/contact), authentication/2FA (/api/v1/auth/*), user profile (/api/v1/users/profile), and Swagger (/api/docs) are live in the backend.',
  },
  {
    question: 'How does CREXENA protect API keys and webhook secrets?',
    answer:
      'API keys are SHA-256 hashed in PostgreSQL with prefix masking, while webhook signing secrets and provider credentials are encrypted at rest with AES-256-GCM.',
  },
];

export function CryptoApiPage(): JSX.Element {
  return (
    <div>
      <PageSeo
        title="Crypto Payment API Overview — REST Architecture & Security"
        description="Overview of CREXENA REST API architecture: JWT & hashed API key authentication, idempotency headers, Zod validation, and HMAC-SHA256 webhooks."
        path="/crypto-api"
      />

      <PageHeroBanner
        badge="Developer REST API v1"
        title="Clean, Idempotent Crypto Payment API Architecture"
        description="Integrate cryptocurrency payment acceptance, live exchange rate feeds, authentication, and HMAC-SHA256 webhook verification with predictable JSON responses."
        primaryCtaLabel="Open API Reference"
        primaryCtaTo="/docs/api"
        secondaryCtaLabel="Inspect Currency Directory"
        secondaryCtaTo="/currencies"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            <Card title="Hashed API Keys">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#00674F]/10 text-[var(--brand-text)] dark:bg-[#19B77A]/15">
                <KeyRound className="h-5 w-5" />
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                Keys are SHA-256 hashed before persistence with prefix masking, scope controls,
                IP allowlists, and instant revocation.
              </p>
            </Card>
            <Card title="Idempotency Keys">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#19B77A]/15 text-[#19B77A]">
                <RefreshCw className="h-5 w-5" />
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                Supply <code className="font-bold">Idempotency-Key</code> headers (allowlisted in
                CORS) on mutations to handle network retries safely.
              </p>
            </Card>
            <Card title="Signed Webhooks">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#00674F]/10 text-[var(--brand-text)] dark:bg-[#19B77A]/15">
                <Webhook className="h-5 w-5" />
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                Webhook specifications use HMAC-SHA256 signatures with timestamp windows and retry
                logging.
              </p>
            </Card>
            <Card title="Zod Validation">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#19B77A]/15 text-[#19B77A]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                Strict schema validation and structured error codes across every{' '}
                <code className="font-bold">/api/v1/*</code> endpoint.
              </p>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <CodeShowcaseTabs />
          </div>
        </div>
      </section>

      <PageFaqSection
        title="API Overview FAQ"
        subtitle="Verified architecture details from the CREXENA Express & Prisma backend."
        items={apiFaqs}
      />

      <PublicCtaBand />
    </div>
  );
}
