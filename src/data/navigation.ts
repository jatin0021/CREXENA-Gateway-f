export type NavIconKey =
  | 'wallet'
  | 'link'
  | 'mouse-pointer'
  | 'layout-grid'
  | 'smartphone'
  | 'file-text'
  | 'repeat'
  | 'send'
  | 'heart'
  | 'layers'
  | 'shopping-bag'
  | 'cpu'
  | 'briefcase'
  | 'gamepad'
  | 'globe'
  | 'book-open'
  | 'terminal'
  | 'puzzle'
  | 'webhook'
  | 'code'
  | 'flask'
  | 'help-circle'
  | 'life-buoy'
  | 'coins'
  | 'network';

export interface NavLinkItem {
  label: string;
  to: string;
  description: string;
  icon: NavIconKey;
}

export interface NavGroup {
  heading: string;
  items: NavLinkItem[];
}

export interface CurrencyShowcaseItem {
  name: string;
  symbol: string;
  to: string;
  badgeBg: string;
  badgeText?: string;
}

export const productsNavGroups: NavGroup[] = [
  {
    heading: 'Accept & Checkout',
    items: [
      {
        label: 'Accept Crypto Payments',
        to: '/accept-crypto',
        description: 'Hosted multi-chain checkout with rate snapshots.',
        icon: 'wallet',
      },
      {
        label: 'Payment Links',
        to: '/products/payment-links',
        description: 'Shareable checkout URLs for direct crypto payments.',
        icon: 'link',
      },
      {
        label: 'Payment Buttons',
        to: '/solutions/payment-buttons',
        description: 'Zero-JS HTML buttons for fixed checkout flows.',
        icon: 'mouse-pointer',
      },
      {
        label: 'Payment Widgets',
        to: '/solutions/payment-widgets',
        description: 'Embeddable Light/Dark asset-picker checkout widgets.',
        icon: 'layout-grid',
      },
      {
        label: 'Point of Sale',
        to: '/solutions/pos',
        description: 'Browser POS keypad with instant QR checkout.',
        icon: 'smartphone',
      },
    ],
  },
  {
    heading: 'Billing & Treasury',
    items: [
      {
        label: 'Payment Invoices',
        to: '/solutions/invoices',
        description: 'Sequential INV-series invoices with PDF export.',
        icon: 'file-text',
      },
      {
        label: 'Recurring Payments',
        to: '/solutions/subscriptions',
        description: 'Monthly & yearly customer-approved invoice billing.',
        icon: 'repeat',
      },
      {
        label: 'Mass Payouts',
        to: '/solutions/mass-payouts',
        description: 'CSV disbursements guarded by whitelists & 2FA.',
        icon: 'send',
      },
      {
        label: 'Donation Tools',
        to: '/solutions/donations',
        description: 'Flexible campaign links & QR checkout for nonprofits.',
        icon: 'heart',
      },
    ],
  },
];

export const solutionsNavGroups: NavGroup[] = [
  {
    heading: 'Commerce & Software',
    items: [
      {
        label: 'E-commerce',
        to: '/solutions/ecommerce',
        description: 'Multi-chain online store checkout without chargebacks.',
        icon: 'shopping-bag',
      },
      {
        label: 'SaaS and Technology',
        to: '/solutions/saas',
        description: 'API billing & customer-approved recurring invoices.',
        icon: 'cpu',
      },
      {
        label: 'Digital Services',
        to: '/solutions/digital-services',
        description: 'Agencies & retainers settled via formal crypto invoices.',
        icon: 'briefcase',
      },
    ],
  },
  {
    heading: 'Platforms & Organizations',
    items: [
      {
        label: 'Gaming and Entertainment',
        to: '/solutions/gaming',
        description: 'Digital content passes & creator payout workflows.',
        icon: 'gamepad',
      },
      {
        label: 'Online Businesses',
        to: '/solutions/online-businesses',
        description: 'Links, widgets & POS unified on one ledger.',
        icon: 'globe',
      },
      {
        label: 'Nonprofits and Donations',
        to: '/solutions/nonprofits',
        description: 'Transparent global donor support across isolated chains.',
        icon: 'heart',
      },
    ],
  },
];

export const currenciesNavItems: NavLinkItem[] = [
  {
    label: 'All Supported Currencies',
    to: '/currencies',
    description: 'Live PostgreSQL directory of 14 network-scoped assets and rates.',
    icon: 'coins',
  },
  {
    label: 'Supported Networks',
    to: '/currencies/networks',
    description: '8 blockchains, confirmation rules, and acceptance vs payout status.',
    icon: 'network',
  },
];

// Genuine cryptocurrencies configured in CREXENA's PostgreSQL seed
export const currenciesShowcaseItems: CurrencyShowcaseItem[] = [
  { name: 'Bitcoin', symbol: 'BTC', to: '/currencies', badgeBg: '#F7931A' },
  { name: 'Ethereum', symbol: 'ETH', to: '/currencies', badgeBg: '#627EEA' },
  { name: 'Tether', symbol: 'USDT', to: '/currencies', badgeBg: '#26A17B' },
  { name: 'USD Coin', symbol: 'USDC', to: '/currencies', badgeBg: '#2775CA' },
  { name: 'TRON', symbol: 'TRX', to: '/currencies', badgeBg: '#EF0027' },
  { name: 'Solana', symbol: 'SOL', to: '/currencies', badgeBg: '#00674F' },
  { name: 'Litecoin', symbol: 'LTC', to: '/currencies', badgeBg: '#345D9D' },
  { name: 'XRP', symbol: 'XRP', to: '/currencies', badgeBg: '#09362B' },
  { name: 'Polygon', symbol: 'POL', to: '/currencies', badgeBg: '#7B3FE4' },
];

export const developersNavGroups: NavGroup[] = [
  {
    heading: 'Documentation & Guides',
    items: [
      {
        label: 'Documentation',
        to: '/docs',
        description: 'Getting started, auth flows & OpenAPI overview.',
        icon: 'book-open',
      },
      {
        label: 'API Reference',
        to: '/docs/api',
        description: 'Implemented /api/v1 endpoints, schemas & errors.',
        icon: 'terminal',
      },
      {
        label: 'Integration Guides',
        to: '/docs/integrations',
        description: 'Links, HTML buttons, widgets & REST integration.',
        icon: 'puzzle',
      },
      {
        label: 'Webhooks',
        to: '/docs/webhooks',
        description: 'HMAC-SHA256 signature verification & replay safety.',
        icon: 'webhook',
      },
    ],
  },
  {
    heading: 'Testing & Support',
    items: [
      {
        label: 'API Overview',
        to: '/crypto-api',
        description: 'Architecture, idempotency & hashed API keys.',
        icon: 'code',
      },
      {
        label: 'Sandbox Environment',
        to: '/docs/sandbox',
        description: 'SANDBOX vs LIVE isolation & health probe.',
        icon: 'flask',
      },
      {
        label: 'FAQ',
        to: '/faq',
        description: 'Answers on networks, ledger safety & sandbox mode.',
        icon: 'help-circle',
      },
      {
        label: 'Contact Support',
        to: '/contact',
        description: 'Reach engineering & compliance support.',
        icon: 'life-buoy',
      },
    ],
  },
];

export const supportedLanguages = [
  { code: 'EN', label: 'English (EN)', status: 'Active' },
] as const;
