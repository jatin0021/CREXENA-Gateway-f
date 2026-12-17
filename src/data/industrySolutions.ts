import { PageFaqItem } from '../components/public/PageFaqSection';

export interface IndustrySolutionSpec {
  slug: string;
  route: string;
  badge: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  layoutVariant: 'workflow-left' | 'cards-top' | 'timeline-split';
  challengesTitle: string;
  challenges: Array<{ title: string; detail: string }>;
  howCryptoHelps: string[];
  crexenaFitTitle: string;
  crexenaFitBody: string;
  recommendedProducts: Array<{
    name: string;
    to: string;
    role: string;
  }>;
  exampleWorkflow: {
    scenarioTitle: string;
    steps: Array<{ label: string; detail: string }>;
  };
  benefits: string[];
  integrationOptions: Array<{
    mode: string;
    summary: string;
    linkLabel: string;
    to: string;
  }>;
  faqs: PageFaqItem[];
}

export const industrySolutionsMap: Record<string, IndustrySolutionSpec> = {
  ecommerce: {
    slug: 'ecommerce',
    route: '/solutions/ecommerce',
    badge: 'E-Commerce Solution',
    seoTitle: 'Cryptocurrency Payments for E-Commerce Stores',
    seoDescription:
      'Accept multi-network cryptocurrency payments in online stores with CREXENA checkout widgets, payment buttons, and double-entry settlement tracking.',
    h1: 'Cryptocurrency Payment Acceptance for E-Commerce Storefronts',
    intro:
      'Online retailers selling internationally often contend with cross-border card declines, rolling reserves, and post-delivery chargeback disputes. CREXENA enables e-commerce merchants to accept push-based cryptocurrency payments across isolated networks alongside existing payment methods.',
    layoutVariant: 'workflow-left',
    challengesTitle: 'Traditional Payment Friction in Online Retail',
    challenges: [
      {
        title: 'Cross-Border Card Declines',
        detail:
          'International shoppers frequently experience false-positive issuer declines when purchasing from foreign storefronts.',
      },
      {
        title: 'Chargeback & Friendly Fraud Exposure',
        detail:
          'Card networks permit reversals weeks after fulfillment, creating manual dispute overhead and inventory loss.',
      },
      {
        title: 'Fragmented Multi-Currency Settlement',
        detail:
          'Managing international acquiring accounts adds reconciliation complexity and settlement delays.',
      },
    ],
    howCryptoHelps: [
      'On-chain cryptocurrency transfers are push-authorized by the customer, eliminating traditional card chargeback reversals.',
      'Network-scoped stablecoins such as USDT_TRC20, USDT_SOL, USDT_POLYGON, and USDC_ERC20 allow buyers to settle in USD-pegged digital assets.',
      'Order-level exchange rate snapshots keep checkout totals transparent during the payment window.',
    ],
    crexenaFitTitle: 'How CREXENA Fits Into E-Commerce Checkout',
    crexenaFitBody:
      'CREXENA operates strictly as your cryptocurrency payment gateway—handling address generation, network confirmation monitoring, and double-entry ledger recording while leaving storefront inventory, shipping, and fulfillment under your store platform.',
    recommendedProducts: [
      {
        name: 'Payment Widgets',
        to: '/solutions/payment-widgets',
        role: 'Embed a Light or Dark multi-asset checkout directly inside your cart page.',
      },
      {
        name: 'Payment Buttons',
        to: '/solutions/payment-buttons',
        role: 'Add zero-JS HTML checkout buttons to product landing pages or promotional offers.',
      },
      {
        name: 'Accept Crypto Payments',
        to: '/accept-crypto',
        role: 'Use hosted checkout pages with 9 deterministic order statuses and QR delivery.',
      },
    ],
    exampleWorkflow: {
      scenarioTitle: 'Example Checkout: $149.00 Hardware Accessory Order',
      steps: [
        {
          label: '1. Cart Selection',
          detail: 'Shopper selects "Pay with Crypto" and chooses USDT_TRC20 at checkout.',
        },
        {
          label: '2. Rate Snapshot',
          detail: 'CREXENA locks the exchange rate and displays the exact TRC20 amount and QR code.',
        },
        {
          label: '3. Confirmation Watch',
          detail: 'Once the Tron network reaches 19 confirmations, status moves to FINISHED.',
        },
        {
          label: '4. Merchant Ledger Credit',
          detail: 'Double-entry journals credit MERCHANT_AVAILABLE minus the 0.50% platform fee.',
        },
      ],
    },
    benefits: [
      'Deterministic 9-state order tracking from WAITING through FINISHED',
      'Separate network tracking so ERC20 and TRC20 transfers never collide',
      'Optional payout disbursements to approved merchant treasury addresses',
    ],
    integrationOptions: [
      {
        mode: 'Embeddable Widget or Button',
        summary: 'Ideal for static storefronts or lightweight landing pages with minimal frontend code.',
        linkLabel: 'Configure Payment Widgets',
        to: '/solutions/payment-widgets',
      },
      {
        mode: 'REST API & Webhooks',
        summary: 'Programmatic order creation and fulfillment triggers synchronized with your OMS.',
        linkLabel: 'Review Integration Guides',
        to: '/docs/integrations',
      },
    ],
    faqs: [
      {
        question: 'Does CREXENA automatically convert received cryptocurrency into fiat bank deposits?',
        answer:
          'No. CREXENA processes cryptocurrency payment acceptance, maintains double-entry crypto merchant balances, and supports crypto payouts to verified whitelist addresses. It does not operate as an exchange or fiat bank processor.',
      },
      {
        question: 'What happens if a shopper sends less than the quoted crypto amount?',
        answer:
          'The order transitions to PARTIALLY_PAID so merchant operations can track the shortfall or process a refund under the gateway refund lifecycle.',
      },
    ],
  },
  saas: {
    slug: 'saas',
    route: '/solutions/saas',
    badge: 'SaaS & Technology',
    seoTitle: 'Cryptocurrency Billing & API Payments for SaaS Companies',
    seoDescription:
      'Support global software subscriptions, B2B invoices, and developer API integrations using CREXENA customer-authorized crypto billing.',
    h1: 'Cryptocurrency Billing and Payment Infrastructure for SaaS Teams',
    intro:
      'Software and infrastructure companies serve developers, agencies, and remote teams worldwide—many of whom prefer paying in stablecoins or major cryptocurrencies rather than corporate cards.',
    layoutVariant: 'cards-top',
    challengesTitle: 'Billing Pain Points for Global SaaS Providers',
    challenges: [
      {
        title: 'Geographic Card Coverage Gaps',
        detail:
          'Customers in emerging developer hubs often face limits on recurring international USD card charges.',
      },
      {
        title: 'Opaque Billing Reconciliation',
        detail:
          'Accepting ad-hoc crypto transfers for annual plans without sequential invoice numbers creates audit friction.',
      },
      {
        title: 'Misleading Auto-Debit Claims',
        detail:
          'Self-custody crypto wallets cannot be silently debited like credit cards, requiring honest invoice-driven renewal flows.',
      },
    ],
    howCryptoHelps: [
      'Gives international developer and enterprise buyers a direct stablecoin or BTC/ETH/SOL payment option.',
      'Pairs recurring billing schedules with explicit customer-authorized invoices rather than unsupported auto-debits.',
      'Provides structured sequential invoice numbers (INV series) and PDF records for corporate accounting.',
    ],
    crexenaFitTitle: 'How CREXENA Fits Into SaaS Revenue Operations',
    crexenaFitBody:
      'CREXENA integrates into your billing tier through customer-authorized recurring invoices, shareable B2B payment links, and developer-first REST APIs backed by PostgreSQL.',
    recommendedProducts: [
      {
        name: 'Recurring Payments',
        to: '/solutions/subscriptions',
        role: 'Manage monthly or yearly plans using explicit INVOICE_APPROVAL renewal cycles.',
      },
      {
        name: 'Payment Invoices',
        to: '/solutions/invoices',
        role: 'Issue formal annual enterprise invoices with downloadable PDF documentation.',
      },
      {
        name: 'Crypto Payment API',
        to: '/crypto-api',
        role: 'Connect billing events and idempotent REST workflows to your SaaS backend.',
      },
    ],
    exampleWorkflow: {
      scenarioTitle: 'Example Flow: Annual $948.00 Developer Seat Renewal',
      steps: [
        {
          label: '1. Renewal Invoice Issued',
          detail: 'Subscription schedule generates a sequential INV-series invoice for the customer.',
        },
        {
          label: '2. Explicit Customer Authorization',
          detail: 'Customer opens the invoice link and selects USDC_SOL or USDT_TRC20 to pay.',
        },
        {
          label: '3. On-Chain Settlement',
          detail: 'Required confirmations verify the payment without duplicate transaction hashes.',
        },
        {
          label: '4. Entitlement Activation',
          detail: 'Merchant workspace reflects FINISHED status so your SaaS extends the seat term.',
        },
      ],
    },
    benefits: [
      'Honest push-payment subscription model with clear ACTIVE, PAST_DUE, and PAUSED states',
      'SANDBOX environment for engineering QA prior to LIVE onboarding',
      'Audit-ready double-entry ledger separation of merchant revenue and gateway fees',
    ],
    integrationOptions: [
      {
        mode: 'Invoice-Driven Subscriptions',
        summary: 'Use CREXENA recurring billing schedules and shareable invoice links.',
        linkLabel: 'Explore Recurring Payments',
        to: '/solutions/subscriptions',
      },
      {
        mode: 'API & Webhook Architecture',
        summary: 'Review authentication, idempotency, and HMAC webhook verification specs.',
        linkLabel: 'Read API Reference',
        to: '/docs/api',
      },
    ],
    faqs: [
      {
        question: 'Can CREXENA pull monthly SaaS fees automatically from a user wallet?',
        answer:
          'No. Cryptocurrency wallets are push-based. CREXENA handles recurring billing through explicit customer-authorized invoices (INVOICE_APPROVAL) so users approve every renewal transfer.',
      },
      {
        question: 'Can engineering teams test SaaS billing flows before going live?',
        answer:
          'Yes. CREXENA operates in SANDBOX mode by default, allowing teams to verify workflows before completing KYC and encrypted live provider setup.',
      },
    ],
  },
  'digital-services': {
    slug: 'digital-services',
    route: '/solutions/digital-services',
    badge: 'Digital Services',
    seoTitle: 'Crypto Invoices & Payment Links for Digital Services & Agencies',
    seoDescription:
      'Collect international client payments for consulting, cloud hosting, design, and engineering retainers with CREXENA invoices and payment links.',
    h1: 'Streamlined Crypto Invoicing and Payment Links for Digital Services',
    intro:
      'Independent agencies, security auditors, cloud consultants, and digital studios frequently deliver work across borders where wire transfers take days and intermediary bank fees erode margins.',
    layoutVariant: 'timeline-split',
    challengesTitle: 'Payment Obstacles for Service Providers',
    challenges: [
      {
        title: 'Slow Correspondent Banking Wires',
        detail:
          'Cross-border SWIFT transfers can take multiple business days and incur unpredictable intermediary deductions.',
      },
      {
        title: 'Manual Wallet Tracking',
        detail:
          'Sending raw wallet addresses over email makes it difficult to tie incoming transfers to specific client milestones.',
      },
      {
        title: 'Multi-Operator Treasury Risk',
        detail:
          'Agencies paying subcontractors need structured approval controls rather than shared hot-wallet keys.',
      },
    ],
    howCryptoHelps: [
      'Provides clients with structured payment links or formal invoices tied to exact project deliverables.',
      'Tracks confirmations and historical USD rate snapshots per milestone in PostgreSQL.',
      'Supports maker-checker payout batches for distributing funds to verified contributor addresses.',
    ],
    crexenaFitTitle: 'How CREXENA Supports Service Workflows',
    crexenaFitBody:
      'From milestone invoicing to subcontractor payouts, CREXENA gives digital service businesses structured payment acceptance, ledger clarity, and multi-operator payout governance without acting as a bank or exchange.',
    recommendedProducts: [
      {
        name: 'Payment Invoices',
        to: '/solutions/invoices',
        role: 'Send itemized milestone invoices with unique INV numbers and PDF records.',
      },
      {
        name: 'Payment Links',
        to: '/products/payment-links',
        role: 'Share quick deposit links for retainers, audits, or advisory sessions.',
      },
      {
        name: 'Mass Payouts',
        to: '/solutions/mass-payouts',
        role: 'Disburse contractor payouts with whitelist validation and TOTP 2FA approval.',
      },
    ],
    exampleWorkflow: {
      scenarioTitle: 'Example Flow: $2,500.00 Security Audit Retainer',
      steps: [
        {
          label: '1. Milestone Invoice Created',
          detail: 'Agency issues INV-2026-0118 for $2,500.00 specifying USDT_ERC20 or BTC.',
        },
        {
          label: '2. Client Checkout',
          detail: 'Client opens the shareable invoice link, scans the QR code, and broadcasts payment.',
        },
        {
          label: '3. Ledger Recording',
          detail: 'Upon required confirmations, CREXENA records balanced DEBIT/CREDIT settlement entries.',
        },
        {
          label: '4. Contractor Payout Batch',
          detail: 'Finance operator approves a whitelisted payout to contributors using 2FA.',
        },
      ],
    },
    benefits: [
      'No coding required to issue invoices or shareable payment links',
      'Maker-checker separation blocks any single user from creating and approving payouts',
      'Clear distinction between pending confirmations and available merchant balance',
    ],
    integrationOptions: [
      {
        mode: 'Merchant Workspace Tools',
        summary: 'Generate invoices and payment links directly without writing code.',
        linkLabel: 'Explore Payment Links',
        to: '/products/payment-links',
      },
      {
        mode: 'Payout Governance Controls',
        summary: 'Inspect whitelist, regex, and TOTP 2FA payout protections.',
        linkLabel: 'Review Mass Payouts',
        to: '/solutions/mass-payouts',
      },
    ],
    faqs: [
      {
        question: 'Can clients download a formal document for their accounting department?',
        answer:
          'Yes. Payment Invoices are designed with sequential INV-series identifiers and PDF document export alongside shareable public checkout links.',
      },
      {
        question: 'Does CREXENA hold custody of client funds as a bank account?',
        answer:
          'No. CREXENA is a cryptocurrency payment gateway tracking payment acceptance, double-entry merchant balances, and crypto payouts; it does not provide banking or fiat conversion.',
      },
    ],
  },
  gaming: {
    slug: 'gaming',
    route: '/solutions/gaming',
    badge: 'Gaming & Entertainment',
    seoTitle: 'Crypto Payment Gateway for Gaming & Digital Entertainment Platforms',
    seoDescription:
      'Accept fast multi-network crypto payments for digital passes, in-app credits, and creator payouts with CREXENA APIs and widgets.',
    h1: 'Multi-Chain Crypto Payment Processing for Gaming and Entertainment',
    intro:
      'Digital entertainment platforms, streaming portals, and online gaming ecosystems serve global communities accustomed to fast digital settlement and micro-transactions across low-fee blockchains.',
    layoutVariant: 'workflow-left',
    challengesTitle: 'Payment Bottlenecks in Digital Entertainment',
    challenges: [
      {
        title: 'High Fee Ratios on Small Purchases',
        detail:
          'Fixed per-transaction card surcharges make low-ticket top-ups and digital passes inefficient.',
      },
      {
        title: 'Token & Network Confusion',
        detail:
          'Players sending funds on the wrong blockchain (e.g., Polygon vs Ethereum) create support backlogs.',
      },
      {
        title: 'Creator & Tournament Disbursements',
        detail:
          'Distributing prize pools or creator shares manually increases operational error and fraud risk.',
      },
    ],
    howCryptoHelps: [
      'Low-fee networks such as Solana (SOL / USDC_SOL), Tron (USDT_TRC20), Polygon (POL / USDT_POLYGON), and Litecoin support smaller ticket sizes.',
      'Strict network-scoped asset selection clarifies exactly which blockchain a player must use.',
      'CSV mass payouts streamline structured creator or tournament disbursements.',
    ],
    crexenaFitTitle: 'How CREXENA Fits Into Gaming Platforms',
    crexenaFitBody:
      'CREXENA provides embeddable checkout widgets, hosted payment flows, and duplicate-transaction protection so platforms can verify digital pass purchases reliably before crediting in-platform items.',
    recommendedProducts: [
      {
        name: 'Payment Widgets',
        to: '/solutions/payment-widgets',
        role: 'Embed a Light or Dark asset-picker widget directly in your account top-up modal.',
      },
      {
        name: 'Mass Payouts',
        to: '/solutions/mass-payouts',
        role: 'Submit audited bulk payouts to whitelisted creator or tournament addresses.',
      },
      {
        name: 'Supported Networks',
        to: '/currencies/networks',
        role: 'Select fast-confirmation networks like SOL, TRX, MATIC, or XRP.',
      },
    ],
    exampleWorkflow: {
      scenarioTitle: 'Example Flow: $15.00 Digital Season Pass Purchase',
      steps: [
        {
          label: '1. Asset Choice',
          detail: 'Player opens the Dark-themed checkout widget and selects USDC_SOL.',
        },
        {
          label: '2. Exact Quote & QR',
          detail: 'CREXENA calculates the exact SPL token amount and enforces the minimum payment rule.',
        },
        {
          label: '3. Duplicate TX Protection',
          detail: 'Unique (network_id, tx_hash, output_index, to_address) guard prevents replay credit.',
        },
        {
          label: '4. Fulfillment',
          detail: 'FINISHED status confirms ledger settlement so your game server unlocks the pass.',
        },
      ],
    },
    benefits: [
      'Composite duplicate-transaction constraints protect against replay exploits',
      'Choice of 8 distinct networks tailored to speed or fee preference',
      'Dark-mode-ready embeddable checkout widget for gaming UIs',
    ],
    integrationOptions: [
      {
        mode: 'Embeddable Dark Widget',
        summary: 'Drop-in checkout UI matching dark entertainment portals.',
        linkLabel: 'Preview Payment Widgets',
        to: '/solutions/payment-widgets',
      },
      {
        mode: 'Webhook Verification',
        summary: 'Authenticate fulfillment events with HMAC-SHA256 signatures.',
        linkLabel: 'Explore Webhook Docs',
        to: '/docs/webhooks',
      },
    ],
    faqs: [
      {
        question: 'How does CREXENA prevent a player from reusing the same transaction hash twice?',
        answer:
          'The payment_transactions schema enforces a unique composite constraint across (network_id, tx_hash, output_index, to_address), rejecting duplicate transaction submissions.',
      },
      {
        question: 'Does CREXENA run an in-game token exchange or trading marketplace?',
        answer:
          'No. CREXENA is strictly a cryptocurrency payment gateway for accepting payments and managing merchant balances and payouts.',
      },
    ],
  },
  'online-businesses': {
    slug: 'online-businesses',
    route: '/solutions/online-businesses',
    badge: 'Online Businesses',
    seoTitle: 'Crypto Payment Tools for Online Businesses & Marketplaces',
    seoDescription:
      'Equip online businesses with hosted crypto checkouts, browser POS, payment links, and unified ledger tracking through CREXENA.',
    h1: 'Flexible Crypto Payment Tools for Modern Online Businesses',
    intro:
      'From specialized digital marketplaces and membership communities to hybrid pop-up brands, growing online businesses need payment tools that work both on the web and in person without complex infrastructure.',
    layoutVariant: 'cards-top',
    challengesTitle: 'Operational Hurdles for Growing Online Brands',
    challenges: [
      {
        title: 'Disconnected Online & Event Channels',
        detail:
          'Running separate tools for website buttons, direct invoices, and live events fragments financial reporting.',
      },
      {
        title: 'Unverified Fee Schedules',
        detail:
          'Hidden custody spreads and variable markups make margin forecasting difficult.',
      },
      {
        title: 'Limited Engineering Bandwidth',
        detail:
          'Smaller teams need reliable HTML buttons, links, and browser POS before committing to custom API builds.',
      },
    ],
    howCryptoHelps: [
      'Combines web checkouts, direct links, and browser-based Point of Sale under one unified ledger.',
      'Displays transparent percentage settlement fees and per-asset fixed payout fees upfront.',
      'Scales smoothly from no-code links and HTML buttons to full REST API integration.',
    ],
    crexenaFitTitle: 'How CREXENA Unifies Online Business Payments',
    crexenaFitBody:
      'Every CREXENA tool—whether a Payment Link, HTML Button, Invoice, or Browser POS—writes into the exact same normalized PostgreSQL ledger and supports the same 14 network-scoped currencies.',
    recommendedProducts: [
      {
        name: 'Payment Buttons',
        to: '/solutions/payment-buttons',
        role: 'Paste clean HTML checkout buttons into any site builder or static page.',
      },
      {
        name: 'Point of Sale (POS)',
        to: '/solutions/pos',
        role: 'Accept in-person crypto payments from any tablet or mobile browser.',
      },
      {
        name: 'Payment Links',
        to: '/products/payment-links',
        role: 'Send instant payment URLs to customers over chat or email.',
      },
    ],
    exampleWorkflow: {
      scenarioTitle: 'Example Flow: Hybrid Online Store & Pop-Up Booth',
      steps: [
        {
          label: '1. Web Orders via Button',
          detail: 'Customers on your website click an embedded Payment Button for fixed-price bundles.',
        },
        {
          label: '2. In-Person POS Sale',
          detail: 'Staff enters $42.50 on the browser POS keypad and shows the customer QR code.',
        },
        {
          label: '3. Shared Ledger Accounting',
          detail: 'Both channels post into your unified double-entry merchant balance.',
        },
        {
          label: '4. Periodic Payout',
          detail: 'Verified operators withdraw available funds to whitelisted wallet addresses.',
        },
      ],
    },
    benefits: [
      'Single ledger across web buttons, links, invoices, and browser POS',
      'Zero specialized POS hardware required',
      'Transparent 0.50% configured default platform fee with no monthly fee tiers',
    ],
    integrationOptions: [
      {
        mode: 'No-Code & HTML Snippets',
        summary: 'Launch with Payment Links, Invoices, or copy-paste HTML Buttons.',
        linkLabel: 'Generate HTML Button',
        to: '/solutions/payment-buttons',
      },
      {
        mode: 'Browser Retail POS',
        summary: 'Test live fiat-to-crypto conversion on our interactive keypad.',
        linkLabel: 'Open POS Simulator',
        to: '/solutions/pos',
      },
    ],
    faqs: [
      {
        question: 'Do I need separate accounts for online buttons and Point of Sale?',
        answer:
          'No. All CREXENA merchant tools operate under the same merchant account and double-entry ledger.',
      },
      {
        question: 'Can I compare fees across assets before enabling them?',
        answer:
          'Yes. Check the live Pricing calculator and Supported Currencies directory to inspect configured limits and fixed payout fees.',
      },
    ],
  },
  nonprofits: {
    slug: 'nonprofits',
    route: '/solutions/nonprofits',
    badge: 'Nonprofits & Donations',
    seoTitle: 'Crypto Donation Tools for Nonprofits & Open-Source Foundations',
    seoDescription:
      'Accept transparent cryptocurrency contributions globally using CREXENA donation links, scannable QR codes, and auditable transaction logs.',
    h1: 'Transparent Cryptocurrency Donation Infrastructure for Nonprofits',
    intro:
      'Charitable organizations, open-source foundations, and community initiatives frequently receive support from international donors who want direct, verifiable contributions without cross-border card friction.',
    layoutVariant: 'timeline-split',
    challengesTitle: 'Fundraising Challenges with Legacy Rails',
    challenges: [
      {
        title: 'International Donation Friction',
        detail:
          'Cross-border card processors may reject foreign donor cards or impose elevated international surcharges.',
      },
      {
        title: 'Audit & Transparency Demands',
        detail:
          'Nonprofits need clear records matching incoming contributions to campaign references and blockchain hashes.',
      },
      {
        title: 'Wallet Safety Across Volunteers',
        detail:
          'Sharing raw private keys across treasury signers creates severe governance risk.',
      },
    ],
    howCryptoHelps: [
      'Allows global supporters to contribute using BTC, ETH, SOL, LTC, or stablecoins across isolated networks.',
      'Captures timestamped rate snapshots and immutable ledger postings for transparent internal reporting.',
      'Protects outgoing treasury grants with withdrawal whitelists and maker-checker 2FA approval.',
    ],
    crexenaFitTitle: 'How CREXENA Fits Nonprofit Contribution Flows',
    crexenaFitBody:
      'CREXENA provides dedicated Donation Tools and Payment Links backed by PostgreSQL audit logs so organizations can accept contributions cleanly without building custom blockchain indexers.',
    recommendedProducts: [
      {
        name: 'Donation Tools',
        to: '/solutions/donations',
        role: 'Configure campaign pages with preset contribution amounts and scannable QR codes.',
      },
      {
        name: 'Payment Links',
        to: '/products/payment-links',
        role: 'Create dedicated links for individual fundraising campaigns or grant rounds.',
      },
      {
        name: 'Security Architecture',
        to: '/security',
        role: 'Review AES-256-GCM encryption, audit logs, and maker-checker controls.',
      },
    ],
    exampleWorkflow: {
      scenarioTitle: 'Example Flow: Open-Source Cryptography Grant Campaign',
      steps: [
        {
          label: '1. Campaign Setup',
          detail: 'Foundation configures a donation page accepting SOL, BTC, and USDC_SOL.',
        },
        {
          label: '2. Donor Contribution',
          detail: 'Supporter chooses $25.00 preset and transfers via scannable QR checkout.',
        },
        {
          label: '3. Confirmation & Receipt',
          detail: 'Network confirmations verify the transfer and log the historical USD valuation.',
        },
        {
          label: '4. Audited Disbursement',
          detail: 'Two authorized treasury officers approve grant payouts via maker-checker 2FA.',
        },
      ],
    },
    benefits: [
      'Flexible contributor amounts without requiring donor sign-up',
      'Clean accounting snapshots at the moment of each contribution',
      'Multi-operator approval safeguards for outgoing grant distributions',
    ],
    integrationOptions: [
      {
        mode: 'Campaign Donation Pages',
        summary: 'Preview flexible donor presets and QR generation.',
        linkLabel: 'Preview Donation Tools',
        to: '/solutions/donations',
      },
      {
        mode: 'Compliance & Sandbox Onboarding',
        summary: 'Contact our team regarding nonprofit verification and sandbox testing.',
        linkLabel: 'Contact Support',
        to: '/contact',
      },
    ],
    faqs: [
      {
        question: 'Does CREXENA charge monthly subscription fees to nonprofits?',
        answer:
          'No monthly platform charge is configured in CREXENA; standard settlement fees apply per settled transaction, and sandbox testing is free.',
      },
      {
        question: 'Does CREXENA provide tax-deductibility certification or custodial banking?',
        answer:
          'No. CREXENA provides payment gateway technology and ledger records; organizations remain responsible for local nonprofit tax receipts and compliance.',
      },
    ],
  },
};
