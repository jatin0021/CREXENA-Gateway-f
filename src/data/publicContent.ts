export interface ProductCatalogItem {
  id: string;
  title: string;
  category: 'Checkout' | 'Billing' | 'Treasury' | 'Developer';
  summary: string;
  route: string;
  highlights: string[];
}

export const productCatalog: ProductCatalogItem[] = [
  {
    id: 'accept-crypto',
    title: 'Accept Crypto Payments',
    category: 'Checkout',
    summary: 'Hosted multi-chain crypto checkout with deterministic exchange rate snapshots and confirmation tracking.',
    route: '/accept-crypto',
    highlights: ['Network-isolated assets', '9 lifecycle statuses', '0.50% transparent fee'],
  },
  {
    id: 'crypto-api',
    title: 'Crypto Payment API',
    category: 'Developer',
    summary: 'RESTful API with idempotency keys, HMAC-SHA256 webhooks, and OpenAPI 3.0 documentation.',
    route: '/crypto-api',
    highlights: ['Idempotent POST requests', 'SHA-256 hashed API keys', 'Signed webhook retries'],
  },
  {
    id: 'invoices',
    title: 'Payment Invoices',
    category: 'Billing',
    summary: 'Formal merchant invoices with unique invoice numbers, PDF downloads, and shareable payment URLs.',
    route: '/solutions/invoices',
    highlights: ['Auto-numbered INV series', 'PDF generation', 'Public checkout link'],
  },
  {
    id: 'payment-links',
    title: 'Payment Links',
    category: 'Checkout',
    summary: 'Reusable or single-order hosted checkout URLs shareable across email, messaging, and QR codes.',
    route: '/products/payment-links',
    highlights: ['Zero frontend code', 'Custom URL slugs', 'Network-scoped checkout'],
  },
  {
    id: 'subscriptions',
    title: 'Recurring Payments & Subscriptions',
    category: 'Billing',
    summary: 'Monthly and yearly subscription plans operating strictly through customer-authorized recurring invoices.',
    route: '/solutions/subscriptions',
    highlights: ['Monthly & yearly cycles', 'Explicit invoice approval', 'Lifecycle webhooks'],
  },
  {
    id: 'payment-buttons',
    title: 'Payment Buttons',
    category: 'Checkout',
    summary: 'Drop-in embeddable HTML buttons configured with fiat amount, currency, and brand colors.',
    route: '/solutions/payment-buttons',
    highlights: ['Zero-dependency HTML', 'Fixed or open amount', 'Instant checkout launch'],
  },
  {
    id: 'payment-widgets',
    title: 'Payment Widgets',
    category: 'Checkout',
    summary: 'Interactive embeddable checkout widgets supporting Light/Dark themes and asset selection.',
    route: '/solutions/payment-widgets',
    highlights: ['Theme-aware embed', 'Live asset selector', 'Real-time status'],
  },
  {
    id: 'mass-payouts',
    title: 'Mass Payouts',
    category: 'Treasury',
    summary: 'Single and CSV bulk payouts guarded by address validation, whitelists, TOTP 2FA, and maker-checker approval.',
    route: '/solutions/mass-payouts',
    highlights: ['Maker-checker 2FA', 'CSV import & export', 'Withdrawal whitelists'],
  },
  {
    id: 'donations',
    title: 'Donation Tools',
    category: 'Checkout',
    summary: 'Transparent public donation links and QR codes for open-source maintainers and non-profits.',
    route: '/solutions/donations',
    highlights: ['Flexible donor amounts', 'Direct QR display', 'Real-time receipt logs'],
  },
  {
    id: 'pos',
    title: 'Point of Sale (POS)',
    category: 'Checkout',
    summary: 'Browser-based retail terminal converting fiat totals into instant scannable crypto payment requests.',
    route: '/solutions/pos',
    highlights: ['Touch keypad entry', 'Zero hardware lock-in', 'Instant confirmation state'],
  },
];

export interface FaqEntry {
  id: string;
  category: 'General' | 'Payments & Networks' | 'Security & Compliance' | 'Developers & API';
  question: string;
  answer: string;
}

export const faqEntries: FaqEntry[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'What is the difference between SANDBOX and LIVE modes on CREXENA?',
    answer:
      'SANDBOX mode uses simulated blockchain addresses and deterministic state transitions so engineering teams can verify integrations without real funds. LIVE mode requires verified encrypted provider credentials and completed KYC verification before accepting mainnet transactions.',
  },
  {
    id: 'faq-2',
    category: 'Payments & Networks',
    question: 'How does CREXENA prevent token collisions across different blockchains?',
    answer:
      'Every asset is strictly scoped to its underlying blockchain_networks record. For example, Tether on Ethereum (USDT_ERC20), Tron (USDT_TRC20), Solana (USDT_SOL), and Polygon (USDT_POLYGON) are separate database currencies with distinct contract addresses, confirmation thresholds, and regex address validators.',
  },
  {
    id: 'faq-3',
    category: 'Security & Compliance',
    question: 'How are merchant balances and payouts protected against race conditions or fraud?',
    answer:
      'CREXENA records all settlements, fees, refunds, and payouts in an append-only double-entry ledger (SUM(DEBIT) == SUM(CREDIT)) using PostgreSQL transactions and DECIMAL(36,18) precision. Payouts additionally enforce withdrawal whitelists, server-side TOTP 2FA verification, and maker-checker separation.',
  },
  {
    id: 'faq-4',
    category: 'Developers & API',
    question: 'How do webhook signatures and idempotency keys work?',
    answer:
      'Every outbound webhook includes an HMAC-SHA256 signature computed from the endpoint secret and timestamp so receivers can reject tampered or replayed payloads. Payment and refund creation endpoints accept an Idempotency-Key header stored in PostgreSQL to prevent duplicate orders on network retries.',
  },
  {
    id: 'faq-5',
    category: 'Payments & Networks',
    question: 'Can CREXENA automatically pull recurring subscription funds from a customer wallet?',
    answer:
      'No. Because cryptocurrency wallets are push-based, CREXENA never claims unauthorized auto-debits. Recurring subscriptions operate through explicit customer-authorized invoice cycles (INVOICE_APPROVAL) with automated billing notifications.',
  },
  {
    id: 'faq-6',
    category: 'Security & Compliance',
    question: 'How are provider API credentials and TOTP secrets stored?',
    answer:
      'All provider credentials, 2FA TOTP seeds, and webhook signing secrets are encrypted at rest using AES-256-GCM with a server-side master key and stripped from all API response DTOs so secrets are never exposed to the frontend.',
  },
  {
    id: 'faq-7',
    category: 'Developers & API',
    question: 'Does CREXENA detect duplicate blockchain transaction hashes?',
    answer:
      'Yes. The payment_transactions table enforces a unique composite constraint across (network_id, tx_hash, output_index, to_address) and verifies network confirmation counts before crediting any payment order.',
  },
];

export interface BlogArticle {
  slug: string;
  title: string;
  category: 'Architecture' | 'Security' | 'Product' | 'Developers';
  publishedAt: string;
  readTime: string;
  excerpt: string;
  sections: Array<{ heading: string; body: string }>;
}

export const blogArticles: BlogArticle[] = [
  {
    slug: 'why-double-entry-accounting-matters-in-crypto-gateways',
    title: 'Why Double-Entry Accounting Matters in Crypto Payment Gateways',
    category: 'Architecture',
    publishedAt: '2026-12-10',
    readTime: '5 min read',
    excerpt:
      'Updating a single balance column invites drift and race conditions. Here is how immutable DEBIT/CREDIT journals keep merchant settlements auditable.',
    sections: [
      {
        heading: 'The Problem with Mutable Balance Columns',
        body: 'In naive payment backends, crediting a merchant simply runs an UPDATE balance = balance + amount. When refunds, partial payments, network fees, and payout locks overlap, reconstructing why a balance reached a given value becomes impossible.',
      },
      {
        heading: 'Balanced Journals Inside PostgreSQL Transactions',
        body: 'CREXENA separates every financial movement into ledger_transactions and immutable ledger_entries rows. Every settlement, fee capture, payout lock, and refund must balance DEBIT and CREDIT amounts inside a single atomic database transaction using DECIMAL(36,18) precision.',
      },
      {
        heading: 'Continuous Reconciliation',
        body: 'Automated reconciliation runs compare cached account balances against ledger entry sums and verify that payment order totals match confirmed blockchain transactions, surfacing discrepancies immediately for finance review.',
      },
    ],
  },
  {
    slug: 'isolating-multi-network-stablecoins-safely',
    title: 'Isolating Multi-Network Stablecoins Without Address Collisions',
    category: 'Developers',
    publishedAt: '2026-12-06',
    readTime: '4 min read',
    excerpt:
      'USDT on Tron, Ethereum, Solana, and Polygon share a ticker symbol but live on incompatible ledgers. Learn how CREXENA models network-scoped assets.',
    sections: [
      {
        heading: 'Never Key Assets by Ticker Alone',
        body: 'Treating "USDT" as a single currency identifier leads to lost funds when a user sends TRC20 tokens to an ERC20 deposit address. CREXENA pairs every currency row with a distinct blockchain_networks foreign key and unique asset_code such as USDT_TRC20 or USDT_ERC20.',
      },
      {
        heading: 'Network-Specific Validation & Confirmations',
        body: 'Each blockchain network defines its own address regular expression, explorer URL templates, and confirmation threshold (e.g., 2 blocks for Bitcoin, 12 for Ethereum, 19 for Tron), enforced prior to ledger settlement.',
      },
    ],
  },
  {
    slug: 'maker-checker-2fa-for-institutional-crypto-payouts',
    title: 'Designing Maker-Checker & TOTP 2FA Workflows for Mass Payouts',
    category: 'Security',
    publishedAt: '2026-12-01',
    readTime: '6 min read',
    excerpt:
      'Preventing single-operator compromise in outgoing crypto disbursements through separation of duties, whitelists, and server-side TOTP verification.',
    sections: [
      {
        heading: 'Separation of Maker and Checker',
        body: 'A single compromised workstation should never be able to drain merchant balances. CREXENA tracks requested_by and approved_by independently, blocking any approval where the checker matches the maker.',
      },
      {
        heading: 'Whitelist & Balance Locking',
        body: 'Before a payout enters approval, destination addresses are validated against network regexes and merchant withdrawal whitelists while funds move atomically from MERCHANT_AVAILABLE into MERCHANT_PAYOUT_LOCKED.',
      },
    ],
  },
  {
    slug: 'idempotent-payment-apis-and-hmac-webhooks',
    title: 'Building Resilient Checkouts with Idempotency Keys & HMAC Webhooks',
    category: 'Product',
    publishedAt: '2026-11-24',
    readTime: '4 min read',
    excerpt:
      'Handling mobile network drops, duplicate checkout clicks, and webhook verification reliably in production integrations.',
    sections: [
      {
        heading: 'Deterministic Retry Handling',
        body: 'Client timeouts frequently trigger automatic HTTP retries. By requiring an Idempotency-Key header on payment and refund mutations, CREXENA replays the original response rather than creating duplicate deposit addresses.',
      },
      {
        heading: 'Verifying Outbound Events',
        body: 'Every webhook delivery signs the raw JSON payload using HMAC-SHA256 with a timestamp header, allowing merchant servers to verify authenticity and discard stale replay attempts.',
      },
    ],
  },
];
