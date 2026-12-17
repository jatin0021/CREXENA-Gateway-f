import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';

const termsSections = [
  {
    id: 'scope',
    title: '1. Scope of Services & Sandbox Mode',
    body: 'CREXENA provides software infrastructure for cryptocurrency payment processing, invoicing, and payout orchestration. By default, accounts operate in SANDBOX mode using simulated transactions that carry no real-world monetary value. LIVE mainnet operations are disabled until valid provider credentials and KYC verification are completed.',
  },
  {
    id: 'non-custodial',
    title: '2. Network Isolation & Address Accuracy',
    body: 'Merchants and end-customers are responsible for sending assets strictly on the designated blockchain network matching the selected asset_code (for example, USDT_TRC20 vs USDT_ERC20). Transfers sent across incompatible chains cannot be automatically recovered.',
  },
  {
    id: 'payouts',
    title: '3. Mass Payouts & Authorization',
    body: 'Outgoing disbursements are governed by withdrawal whitelists, available ledger balances, server-side TOTP verification, and maker-checker separation where required. CREXENA reserves the right to hold or reject payouts failing compliance or reconciliation checks.',
  },
  {
    id: 'fees',
    title: '4. Fees & Ledger Accounting',
    body: 'Standard platform fees and fixed network payout fees are disclosed per currency in the public directory prior to transaction creation and recorded as immutable double-entry ledger postings.',
  },
];

export function TermsPage(): JSX.Element {
  return (
    <div>
      <PageSeo
        title="Terms and Conditions"
        description="Operational terms governing CREXENA cryptocurrency payment gateway sandbox and merchant platform usage."
        path="/legal/terms"
      />
      <PageHeroBanner
        badge="Legal"
        title="Terms and Conditions"
        description="Effective Date: December 14, 2026 · Operational terms governing CREXENA Sandbox and Merchant platform usage."
      />

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <aside className="lg:col-span-4">
          <div className="sticky top-24 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-[0_12px_30px_-20px_rgba(5,35,28,0.18)]">
            <div className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--brand-text)]">
              Sections
            </div>
            <ul className="space-y-2.5 text-xs font-semibold">
              {termsSections.map((sec) => (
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
          {termsSections.map((sec) => (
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
