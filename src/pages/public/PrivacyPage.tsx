import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';

const privacySections = [
  {
    id: 'collection',
    title: '1. Data We Collect',
    body: 'CREXENA collects account registration details, contact inquiry submissions, KYC verification records, API request telemetry, and blockchain transaction references necessary to operate payment processing, fraud prevention, and ledger reconciliation.',
  },
  {
    id: 'encryption',
    title: '2. Credential & Secret Protection',
    body: 'Passwords are hashed using bcrypt, API keys and refresh tokens are stored as SHA-256 digests, and provider credentials, TOTP seeds, and webhook secrets are encrypted at rest with AES-256-GCM.',
  },
  {
    id: 'retention',
    title: '3. Audit & Ledger Retention',
    body: 'Financial ledger entries, KYC audit history, and security audit logs are retained as append-only records to preserve accounting integrity and regulatory traceability.',
  },
  {
    id: 'contact',
    title: '4. Privacy Requests',
    body: 'Account holders may request profile corrections or data inquiries by contacting security@crexena.io or submitting a request through the Contact Us page.',
  },
];

export function PrivacyPage(): JSX.Element {
  return (
    <div>
      <PageSeo
        title="Privacy Policy"
        description="How CREXENA collects, encrypts, and retains merchant account, KYC verification, and security audit telemetry data."
        path="/legal/privacy"
      />
      <PageHeroBanner
        badge="Legal"
        title="Privacy Policy"
        description="Effective Date: December 14, 2026 · How CREXENA handles merchant, customer, KYC, and security telemetry data."
      />

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <aside className="lg:col-span-4">
          <div className="sticky top-24 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-[0_12px_30px_-20px_rgba(5,35,28,0.18)]">
            <div className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--brand-text)]">
              Sections
            </div>
            <ul className="space-y-2.5 text-xs font-semibold">
              {privacySections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="block rounded-lg px-2.5 py-1.5 text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--brand-text)]"
                  >
                    {sec.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="space-y-6 lg:col-span-8">
          {privacySections.map((sec) => (
            <section
              key={sec.id}
              id={sec.id}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-7 shadow-[0_12px_30px_-20px_rgba(5,35,28,0.16)]"
            >
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">{sec.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">{sec.body}</p>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}
