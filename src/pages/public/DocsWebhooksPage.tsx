import { useState } from 'react';
import { Lock, RefreshCw, ShieldCheck, Webhook } from 'lucide-react';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PageFaqSection } from '../../components/public/PageFaqSection';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Badge, Card, Input } from '../../components/ui';

const webhookEvents = [
  { event: 'payment.created', when: 'Payment order initialized with WAITING status and deposit address.' },
  { event: 'payment.confirming', when: 'Inbound transaction detected; awaiting required network confirmations.' },
  { event: 'payment.finished', when: 'Confirmations verified and double-entry ledger settlement posted.' },
  { event: 'payment.partially_paid', when: 'Received amount is below expected payment amount.' },
  { event: 'payment.expired', when: 'Payment window elapsed prior to confirmation.' },
  { event: 'refund.completed', when: 'Approved refund settled and debited in ledger.' },
];

const webhookFaqs = [
  {
    question: 'Why must receivers verify HMAC-SHA256 signatures against the raw request body?',
    answer:
      'Re-serializing parsed JSON can alter key order or whitespace and cause signature mismatches. Always compute the HMAC-SHA256 digest over the exact timestamp and raw UTF-8 payload string.',
  },
  {
    question: 'How does timestamp verification prevent replay attacks?',
    answer:
      'By including a Unix timestamp in the signed string (`${timestamp}.${rawBody}`), merchant servers can reject deliveries older than a strict tolerance window such as 300 seconds.',
  },
  {
    question: 'How are webhook signing secrets stored on CREXENA?',
    answer:
      'According to CREXENA security design, webhook signing secrets are encrypted at rest with AES-256-GCM using the server-side master key and never leaked in public API responses.',
  },
];

export function DocsWebhooksPage(): JSX.Element {
  const [sampleTimestamp, setSampleTimestamp] = useState('1797390000');
  const [sampleOrderId, setSampleOrderId] = useState('ORD-9042');
  const [sampleStatus, setSampleStatus] = useState('FINISHED');

  const rawPayload = JSON.stringify(
    {
      event: `payment.${sampleStatus.toLowerCase()}`,
      orderId: sampleOrderId,
      assetCode: 'USDT_TRC20',
      status: sampleStatus,
      mode: 'SANDBOX',
    },
    null,
    2,
  );

  return (
    <div>
      <PageSeo
        title="Webhooks & HMAC-SHA256 Verification"
        description="Learn how CREXENA signed webhooks deliver payment lifecycle notifications with HMAC-SHA256 verification, replay protection, and delivery retries."
        path="/docs/webhooks"
      />

      <PageHeroBanner
        badge="Webhook Specification"
        title="HMAC-SHA256 Signed Webhooks &amp; Replay Protection"
        description="Configure your server to verify cryptographic webhook signatures, enforce timestamp freshness windows, and process payment status updates idempotently."
        primaryCtaLabel="Explore API Reference"
        primaryCtaTo="/docs/api"
        secondaryCtaLabel="Security Architecture"
        secondaryCtaTo="/security"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-2xl border border-[#D97706]/40 bg-[var(--warning-bg)] p-5 text-xs leading-relaxed text-[var(--warning-text)]">
          <strong>Implementation Note:</strong> Webhook endpoint CRUD, delivery logs, and automated
          retry workers are specified in CREXENA&apos;s Phase 7 database schema (`webhook_endpoints`
          and `webhook_deliveries`) and are not yet exposed on live public REST routes. Use this
          specification to prepare your verification handler.
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <Card title="Security Guarantees">
              <div className="space-y-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                <div className="flex items-start gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-text)]" />
                  <div>
                    <strong className="text-[var(--text-primary)]">HMAC-SHA256 Digest:</strong>{' '}
                    Computed over <code className="font-bold">{`\${timestamp}.\${rawBody}`}</code>{' '}
                    using your endpoint signing secret.
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#19B77A]" />
                  <div>
                    <strong className="text-[var(--text-primary)]">Constant-Time Compare:</strong>{' '}
                    Use <code className="font-bold">crypto.timingSafeEqual</code> to prevent timing
                    side-channel leaks.
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5">
                  <RefreshCw className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-text)]" />
                  <div>
                    <strong className="text-[var(--text-primary)]">Idempotent Receivers:</strong>{' '}
                    Track processed event IDs so retried deliveries never double-fulfill an order.
                  </div>
                </div>
              </div>
            </Card>

            <Card title="Payload Preview Controls">
              <div className="space-y-3">
                <Input
                  label="Timestamp Header"
                  value={sampleTimestamp}
                  onChange={(e) => setSampleTimestamp(e.target.value)}
                />
                <Input
                  label="Order ID"
                  value={sampleOrderId}
                  onChange={(e) => setSampleOrderId(e.target.value)}
                />
                <Input
                  label="Lifecycle Status"
                  value={sampleStatus}
                  onChange={(e) => setSampleStatus(e.target.value)}
                />
              </div>
            </Card>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <Card
              title="Node.js Signature Verification Handler"
              subtitle="Verify X-Crexena-Signature and timestamp freshness before parsing"
              action={<Badge variant="info">HMAC-SHA256</Badge>}
            >
              <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-[#05231C] p-5 text-xs leading-relaxed text-[#E3F3ED]">
                <code>{`import crypto from 'node:crypto';

export function verifyWebhookSignature(rawBody, signatureHex, timestamp, secret) {
  const ageSeconds = Math.abs(Math.floor(Date.now() / 1000) - Number(timestamp));
  if (!Number.isFinite(ageSeconds) || ageSeconds > 300) {
    return false; // Reject stale replay
  }

  const expected = crypto
    .createHmac('sha256', secret)
    .update(\`\${timestamp}.\${rawBody}\`)
    .digest('hex');

  const a = Buffer.from(signatureHex, 'hex');
  const b = Buffer.from(expected, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}`}</code>
              </pre>
            </Card>

            <Card title="Sample Signed Event Body" action={<Webhook className="h-4 w-4 text-[#19B77A]" />}>
              <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-[#05231C] p-5 text-xs leading-relaxed text-[#E3F3ED]">
                <code>{`// Signed String: "${sampleTimestamp}." + rawBody\n${rawPayload}`}</code>
              </pre>
            </Card>

            <Card title="Lifecycle Event Catalog">
              <div className="divide-y divide-[var(--border-color)] text-xs">
                {webhookEvents.map((ev) => (
                  <div key={ev.event} className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between">
                    <code className="font-bold text-[var(--brand-text)]">{ev.event}</code>
                    <span className="text-[var(--text-secondary)]">{ev.when}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      <PageFaqSection
        title="Webhooks FAQ"
        subtitle="Verification best practices for handling asynchronous blockchain settlement events."
        items={webhookFaqs}
      />

      <PublicCtaBand />
    </div>
  );
}
