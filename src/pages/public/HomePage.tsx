import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowRight,
  ArrowUpRight,
  CreditCard,
  Globe2,
} from 'lucide-react';
import { fetchPublicStats } from '../../services/api';
import { CryptoLogo } from '../../components/public/CryptoLogo';
import { PageSeo } from '../../components/public/PageSeo';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import {
  GatewayGlobalPayoutGraphic,
  GrowBeyondCapSvg,
  HeroCenterpieceGraphic,
  HeroGlobeGraphic,
  HeroRunningCircuitSvg,
  HeroStackedCardsGraphic,
  MobileAppShowcaseScreens,
  Section2SculptedNotchSvg,
} from '../../components/public/PaynodeVisuals';
import freelancersImg from '../../assets/who-we-serve-freelancers.jpg';
import businessesImg from '../../assets/who-we-serve-businesses.jpg';
import marketplacesImg from '../../assets/who-we-serve-marketplaces.jpg';

const numberedFeatures = [
  {
    num: '001',
    titleLine1: 'CRYPTO PAYMENT',
    titleLine2: 'GATEWAY API',
    description:
      'Idempotent REST endpoints, OpenAPI 3.0 specs, and HMAC-SHA256 webhooks with retries.',
    to: '/crypto-api',
  },
  {
    num: '002',
    titleLine1: 'REAL-TIME RATE',
    titleLine2: 'SNAPSHOTS',
    description:
      'Lock historical exchange rates per order across network-isolated crypto assets.',
    to: '/currencies',
  },
  {
    num: '003',
    titleLine1: 'SMART INVOICE &',
    titleLine2: 'POS TOOLS',
    description:
      'Generate sequential INV-series invoices, checkout buttons, and embeddable widgets.',
    to: '/solutions/invoices',
  },
  {
    num: '004',
    titleLine1: 'MAKER-CHECKER',
    titleLine2: 'MASS PAYOUTS',
    description:
      'Automate bulk CSV payouts guarded by whitelists, regex checks, and 2FA approval.',
    to: '/solutions/mass-payouts',
  },
];

export function HomePage(): JSX.Element {
  const [activeFeatureNum, setActiveFeatureNum] = useState<string>('001');

  const statsQuery = useQuery({
    queryKey: ['public-stats'],
    queryFn: fetchPublicStats,
  });

  const stats = statsQuery.data;

  return (
    <div className="overflow-x-hidden">
      <PageSeo
        title="CREXENA — Cryptocurrency Payment Gateway for Global Businesses"
        description="Accept, process, and manage cryptocurrency payments across 8 blockchains and 14 network-isolated assets using CREXENA REST APIs, invoices, payment links, and double-entry ledger tools."
        path="/"
      />
      {/* 1 & 2 TOP CONTINUOUS CANVAS — Seamless Hero into Sculpted Section 2 Cutout (zero divider lines) */}
      <div className="relative" style={{ background: 'var(--bg-hero-seamless)' }}>
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-14 lg:min-h-[660px] lg:pt-32 lg:pb-14">
          {/* Giant edge-to-edge watermark behind centerpiece */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none overflow-hidden px-2 text-center text-[64px] font-extrabold uppercase leading-[0.88] tracking-[0.06em] text-white/75 dark:text-white/[0.07] sm:text-[130px] md:text-[170px] lg:text-[215px] xl:text-[245px]"
          >
            CREXENA
          </div>

          {/* Full-width stepped running SVG circuit path & center radar node */}
          <HeroRunningCircuitSvg className="pointer-events-none absolute inset-x-0 bottom-2 z-30 hidden h-[440px] w-full lg:block" />

          {/* Foreground 3-column composition overlapping lower watermark */}
          <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-6">
              {/* Left Flanking Card (curved top-right corner like reference) with Overlapping 3D Globe SVG */}
              <div className="order-2 mt-16 lg:order-1 lg:col-span-3 lg:mt-0 lg:pb-4">
                <div className="relative rounded-2xl rounded-tr-[52px] border border-white/70 bg-[var(--bg-surface)] px-6 pb-6 pt-24 shadow-[0_24px_54px_rgba(9,54,43,0.1)] dark:border-[var(--border-color)]">
                  <div className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2">
                    <HeroGlobeGraphic className="h-36 w-36 drop-shadow-xl" />
                  </div>

                  <h1 className="text-[17px] font-normal leading-[1.45] text-[var(--text-secondary)]">
                    <span className="font-extrabold text-[var(--text-primary)]">
                      Accept And Settle
                    </span>{' '}
                    Crypto Worldwide Fast, Secure, And{' '}
                    <span className="font-extrabold text-[var(--text-primary)]">
                      Deterministic
                    </span>
                  </h1>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border-color)]/70 pt-3.5 text-xs font-bold">
                    <Link
                      to="/accept-crypto"
                      className="inline-flex items-center gap-1.5 text-[var(--brand-text)] hover:underline"
                    >
                      <span>Start Accepting</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to="/crypto-api"
                      className="text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      Explore API
                    </Link>
                  </div>
                </div>
              </div>

              {/* Centerpiece Tall Sovereign Crypto Core SVG + Floating Asset Stat Pill */}
              <div className="order-1 -mt-8 flex justify-center lg:order-2 lg:col-span-6 lg:-mt-32">
                <div className="relative flex w-full max-w-[420px] items-end justify-center">
                  <HeroCenterpieceGraphic className="h-auto w-[270px] sm:w-[340px] lg:w-[390px]" />

                  {/* Floating Stat Pill (mirrors reference's 3-avatar + 7M+ USERS pill) */}
                  <div className="animate-float-soft absolute right-0 top-4 z-30 flex items-center gap-3 rounded-full border border-[var(--border-color)]/60 bg-[var(--bg-surface)] px-4 py-2 shadow-[0_14px_34px_rgba(9,54,43,0.14)] sm:right-0 sm:top-20 lg:left-[72%] lg:right-auto lg:top-28 lg:whitespace-nowrap">
                    <div className="flex -space-x-1.5">
                      <CryptoLogo
                        symbol="BTC"
                        size={26}
                        className="rounded-full ring-2 ring-[var(--bg-surface)]"
                      />
                      <CryptoLogo
                        symbol="ETH"
                        size={26}
                        className="rounded-full ring-2 ring-[var(--bg-surface)]"
                      />
                      <CryptoLogo
                        symbol="USDT"
                        size={26}
                        className="rounded-full ring-2 ring-[var(--bg-surface)]"
                      />
                    </div>
                    <div className="leading-none">
                      <div className="flex items-center gap-1.5 text-sm font-extrabold text-[var(--text-primary)]">
                        <span>{stats?.supportedCurrencies ?? 14}+</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#19B77A]" />
                      </div>
                      <div className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        {stats?.supportedNetworks ?? 8} CHAINS · 0.50%
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Flanking 3-Layer Stacked Settlement Cards */}
              <div className="order-3 lg:order-3 lg:col-span-3 lg:pb-8">
                <HeroStackedCardsGraphic />
              </div>
            </div>
          </div>
        </section>

        {/* 2A. SCULPTED SEAMLESS TRANSITION BAND — Rounded Surface Shoulders Rising Into Hero Gradient */}
        <div className="relative z-20">
          {/* Desktop sculpted SVG cutout: continuous var(--bg-surface) shoulders with open center trapezoid */}
          <Section2SculptedNotchSvg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" />

          {/* Mobile/tablet fallback surface wrapper */}
          <div className="relative mx-auto max-w-7xl rounded-t-3xl bg-[var(--bg-surface)] px-4 pt-8 pb-6 sm:px-6 lg:rounded-none lg:bg-transparent lg:px-8 lg:pt-0 lg:pb-0">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-6">
              {/* Left Shoulder: Circular Service Icons + Mission + Underlined Link */}
              <div className="order-2 pb-4 lg:order-1 lg:col-span-4 lg:py-10">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#05231C] text-white shadow-md">
                    <Globe2 className="h-4 w-4" />
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00674F] text-white shadow-md shadow-[#00674F]/25">
                    <CreditCard className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-5 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
                  CREXENA empowers businesses to accept and settle crypto globally.
                </p>
                <Link
                  to="/products"
                  className="mt-5 inline-block border-b border-[var(--text-primary)] pb-0.5 text-xs font-extrabold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[#00674F] hover:text-[var(--brand-text)]"
                >
                  OUR SERVICES
                </Link>
              </div>

              {/* Center Recessed Trapezoid Area (continuous hero gradient behind headline!) */}
              <div className="order-1 flex flex-col items-center lg:order-2 lg:col-span-4">
                <div className="relative flex w-full flex-col items-center rounded-2xl bg-[linear-gradient(180deg,rgba(0,103,79,0.22)_0%,rgba(0,103,79,0.56)_100%)] px-6 pb-8 pt-9 text-center lg:rounded-none lg:bg-none lg:pb-12 lg:pt-8">
                  <Link
                    to="/auth/register"
                    className="inline-flex items-center gap-2.5 rounded-full border border-white/80 bg-[var(--bg-surface)] px-6 py-2.5 text-xs font-bold text-[var(--text-primary)] shadow-[0_10px_28px_rgba(5,35,28,0.12)] transition-all hover:-translate-y-0.5 hover:border-[#00674F] hover:text-[var(--brand-text)] dark:border-[var(--border-color)] lg:-mt-12"
                  >
                    <span>Open Account</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <h2 className="mt-5 text-2xl font-extrabold uppercase leading-[1.06] tracking-tight text-white drop-shadow-[0_2px_10px_rgba(5,35,28,0.25)] sm:text-3xl lg:mt-6">
                    FAST SEND,
                    <br />
                    FAST RECEIVE
                  </h2>
                </div>
              </div>

              {/* Right Shoulder: Live Gateway Metric + View Stats */}
              <div className="order-3 pb-4 lg:order-3 lg:col-span-4 lg:py-10">
                <div className="lg:ml-auto lg:max-w-[265px] xl:max-w-[290px]">
                  <div className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                    NETWORK COVERAGE
                  </div>
                  <div className="my-4 border-t border-[var(--border-color)]/60" />
                  <div className="flex items-center gap-4">
                    <div className="text-4xl font-extrabold tracking-tight text-[var(--brand-text)] sm:text-5xl">
                      {stats?.supportedCurrencies ?? 14}+
                    </div>
                    <div className="text-xs leading-snug text-[var(--text-secondary)]">
                      Crypto Assets
                      <br />
                      Supported On
                      <br />
                      CREXENA
                    </div>
                  </div>
                  <Link
                    to="/currencies"
                    className="mt-5 inline-flex items-center gap-1.5 border-b border-[var(--text-primary)] pb-0.5 text-xs font-extrabold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[#00674F] hover:text-[var(--brand-text)]"
                  >
                    <span>VIEW CURRENCIES</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2B. LOWER SPLIT SHOWCASE — Flows Seamlessly on Surface Without Any Divider */}
      <section className="bg-[var(--bg-surface)] px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pb-24 lg:pt-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-extrabold uppercase leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-4xl">
                SETTLE AND PAY GLOBALLY WITH CREXENA
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
                CREXENA Infrastructure Helps You Onboard Merchants And Settle Crypto Across{' '}
                <strong className="font-bold text-[var(--text-primary)]">
                  {stats?.supportedNetworks ?? 8} Blockchains
                </strong>{' '}
                Quickly, Securely, And Without Borders.
              </p>
              <Link
                to="/solutions/mass-payouts"
                className="mt-6 inline-flex items-center gap-1.5 border-b border-[#00674F] pb-0.5 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-text)] transition-colors hover:text-[#00523E] dark:border-[#22C58B] dark:hover:text-[#34D399]"
              >
                <span>EXPLORE GATEWAY TOOLS</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <GatewayGlobalPayoutGraphic />
            </div>
          </div>
        </div>
      </section>

      {/* 4. DEEP NAVY PROMOTIONAL ANCHOR — Sculpted U-Notch Card with Floating Photorealistic Globe */}
      <section className="px-4 pb-16 pt-24 sm:px-6 sm:pt-28 lg:px-8 lg:pb-20 lg:pt-32">
        <div className="relative mx-auto max-w-7xl">
          {/* Floating Photorealistic 3D Globe centered inside the U-shaped recess */}
          <div className="pointer-events-none absolute -top-20 left-1/2 z-20 -translate-x-1/2 sm:-top-24 lg:-top-28">
            <HeroGlobeGraphic className="h-40 w-40 sm:h-56 sm:w-56 lg:h-[280px] lg:w-[280px]" />
          </div>

          {/* Top Sculpted Navy Cap with Circular U-Cutout */}
          <GrowBeyondCapSvg className="block h-auto w-full" />

          {/* Seamless Lower Navy Card Body */}
          <div className="-mt-px rounded-b-[28px] bg-[var(--bg-navy-card)] px-6 pb-14 pt-6 text-center text-white sm:px-10 sm:pb-16 lg:pb-20">
            <h2 className="mx-auto max-w-3xl text-2xl font-extrabold uppercase leading-[1.1] tracking-tight sm:text-4xl lg:text-[42px]">
              GROW BEYOND
              <br />
              BORDERS WITH CREXENA
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-xs leading-relaxed text-[#B3DDD0]/90 sm:text-sm">
              Whether You&apos;re Accepting Global Checkouts Or Automating Mass Payouts, CREXENA
              Makes It Simple, Deterministic, And Without Hidden Custody Markups
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                to="/products"
                className="inline-flex items-center gap-3 rounded-full border border-white/55 px-7 py-3 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-[#19B77A] hover:bg-white/10"
              >
                <span>Explore More</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHO WE SERVE — Open Divider-Free Zig-Zag Editorial Rows */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <h2 className="text-center text-3xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] sm:text-4xl">
          WHO WE SERVE
        </h2>

        <div className="mt-14 space-y-16 lg:mt-16 lg:space-y-24">
          {/* Row 1: Image Left, Copy Right — Freelancers */}
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 lg:gap-16">
            <div className="md:col-span-6">
              <div className="overflow-hidden rounded-[24px] shadow-[0_20px_50px_rgba(5,35,28,0.12)]">
                <img
                  src={freelancersImg}
                  alt="Independent developer working remotely with CREXENA invoices"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-6">
              <h3 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Freelancers
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
                Say Goodbye To Settlement Delays And Complicated Systems. With{' '}
                <strong className="font-bold text-[var(--text-primary)]">CREXENA</strong>, You Get
                A Simple, Fast, And Reliable Way To Receive Crypto From Clients Around The World
                With{' '}
                <strong className="font-bold text-[var(--text-primary)]">
                  Zero Custody Markups
                </strong>{' '}
                And Full Control Over Your Funds.
              </p>
              <Link
                to="/solutions/invoices"
                className="mt-6 inline-flex items-center gap-1.5 border-b border-[#00674F] pb-0.5 text-xs font-bold uppercase tracking-wider text-[var(--brand-text)] transition-colors hover:text-[#00523E] dark:border-[#22C58B] dark:hover:text-[#34D399]"
              >
                <span>GET PAID FASTER</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Row 2: Copy Left, Image Right — Businesses */}
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 lg:gap-16">
            <div className="order-2 md:order-1 md:col-span-6">
              <h3 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Businesses
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
                Whether You&apos;re A Startup Or An Established Company, CREXENA Empowers You To
                Manage Cross-Border{' '}
                <strong className="font-bold text-[var(--text-primary)]">
                  Transactions Effortlessly.
                </strong>{' '}
                Scale Your Operations, Pay Vendors Globally, And Keep{' '}
                <strong className="font-bold text-[var(--text-primary)]">
                  Your Ledger Organized.
                </strong>
              </p>
              <Link
                to="/solutions/subscriptions"
                className="mt-6 inline-flex items-center gap-1.5 border-b border-[#00674F] pb-0.5 text-xs font-bold uppercase tracking-wider text-[var(--brand-text)] transition-colors hover:text-[#00523E] dark:border-[#22C58B] dark:hover:text-[#34D399]"
              >
                <span>START MANAGING PAYMENTS</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="order-1 md:order-2 md:col-span-6">
              <div className="overflow-hidden rounded-[24px] shadow-[0_20px_50px_rgba(5,35,28,0.12)]">
                <img
                  src={businessesImg}
                  alt="Enterprise finance and engineering team reviewing cross-border settlements"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Row 3: Image Left, Copy Right — Marketplaces */}
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 lg:gap-16">
            <div className="md:col-span-6">
              <div className="overflow-hidden rounded-[24px] shadow-[0_20px_50px_rgba(5,35,28,0.12)]">
                <img
                  src={marketplacesImg}
                  alt="Marketplace platform automating global seller crypto payouts"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-6">
              <h3 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Marketplaces
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
                From Small Online Shops To Large-Scale Platforms, CREXENA Helps You Automate And
                Streamline Payouts To Sellers And Partners{' '}
                <strong className="font-bold text-[var(--text-primary)]">Worldwide.</strong>{' '}
                Increase Trust, And Ensure Everyone Gets Paid On Time{' '}
                <strong className="font-bold text-[var(--text-primary)]">
                  Without Hidden Costs.
                </strong>
              </p>
              <Link
                to="/solutions/mass-payouts"
                className="mt-6 inline-flex items-center gap-1.5 border-b border-[#00674F] pb-0.5 text-xs font-bold uppercase tracking-wider text-[var(--brand-text)] transition-colors hover:text-[#00523E] dark:border-[#22C58B] dark:hover:text-[#34D399]"
              >
                <span>STREAMLINE YOUR PAYOUTS</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SOFT MINT-EMERALD 3-SCREEN MOBILE CONSOLE SHOWCASE */}
      <section className="bg-[linear-gradient(135deg,#ECF7F3_0%,#D9EFE7_52%,#B3DDD0_100%)] px-4 py-16 dark:bg-[linear-gradient(135deg,#05231C_0%,#06251D_55%,#093B2F_100%)] sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-extrabold uppercase leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[52px]">
            USER FRIENDLY
            <br />
            MOBILE CONSOLE
          </h2>

          <MobileAppShowcaseScreens />
        </div>
      </section>

      {/* 7. EDITORIAL FEATURES SECTION — Giant Fading "FEATURES" + 001–004 Rows */}
      <section className="bg-[var(--bg-surface)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <div
            aria-hidden="true"
            className="select-none overflow-hidden bg-gradient-to-b from-[#8AC9B4] via-[#C6E6DA] to-transparent bg-clip-text pb-2 text-center text-[54px] font-bold uppercase leading-[0.86] tracking-[0.04em] text-transparent dark:from-[#1A634E] dark:via-[#0D3D31] dark:to-transparent sm:text-[108px] md:text-[116px] lg:text-[184px]"
          >
            FEATURES
          </div>

          <div
            className="mt-2 divide-y divide-[var(--border-color)]/60 border-t border-[var(--border-color)]/60"
            onMouseLeave={() => setActiveFeatureNum('001')}
          >
            {numberedFeatures.map((feat) => {
              const isActive = activeFeatureNum === feat.num;
              return (
                <div
                  key={feat.num}
                  onMouseEnter={() => setActiveFeatureNum(feat.num)}
                  className="grid grid-cols-1 items-center gap-6 py-9 transition-colors sm:py-11 md:grid-cols-12"
                >
                  <div className="md:col-span-2">
                    <span className="inline-flex h-9 items-center justify-center rounded-full border-[1.5px] border-[#00674F] px-5 text-[15px] font-medium tracking-[0.04em] text-[var(--brand-text)] dark:border-[#22C58B]">
                      {feat.num}
                    </span>
                  </div>

                  <h3 className="text-2xl font-medium uppercase leading-[1.12] tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-[32px] md:col-span-5">
                    {feat.titleLine1}
                    <br />
                    {feat.titleLine2}
                  </h3>

                  <p className="max-w-[240px] text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px] md:col-span-3">
                    {feat.description}
                  </p>

                  <div className="flex md:col-span-2 md:justify-end">
                    <Link
                      to={feat.to}
                      aria-label={`Explore ${feat.titleLine1} ${feat.titleLine2}`}
                      className={`inline-flex h-20 w-20 items-center justify-center rounded-full transition-all duration-200 sm:h-24 sm:w-24 ${
                        isActive
                          ? 'scale-105 bg-[#05231C] text-white shadow-lg dark:bg-[#00674F]'
                          : 'bg-[#9ED3C1] text-white hover:scale-105 hover:bg-[#05231C] dark:bg-[#104637] dark:text-[#B3DDD0] dark:hover:bg-[#00674F] dark:hover:text-white'
                      }`}
                    >
                      <ArrowUpRight className="h-8 w-8 sm:h-9 sm:w-9" strokeWidth={2.2} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CLOSING QR CTA SECTION FLOWING INTO DEEP NAVY FOOTER */}
      <PublicCtaBand />
    </div>
  );
}
