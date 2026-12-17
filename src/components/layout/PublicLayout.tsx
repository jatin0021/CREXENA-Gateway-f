import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ChevronDown,
  ChevronRight,
  Code2,
  Coins,
  Cpu,
  FileText,
  FlaskConical,
  Gamepad2,
  Globe,
  HeartHandshake,
  HelpCircle,
  Layers,
  LayoutGrid,
  LifeBuoy,
  Link2,
  LogIn,
  Menu,
  MousePointerClick,
  Network,
  Puzzle,
  Repeat,
  Scale,
  Send,
  ShoppingBag,
  Smartphone,
  Terminal,
  Wallet,
  Webhook,
  X,
} from 'lucide-react';
import { PaynodeLogo } from './PaynodeLogo';
import { CryptoLogo } from '../public/CryptoLogo';
import { useAuth } from '../../contexts/AuthContext';
import { ThemeToggle, Button } from '../ui';
import {
  currenciesNavItems,
  currenciesShowcaseItems,
  developersNavGroups,
  NavGroup,
  NavIconKey,
  productsNavGroups,
  solutionsNavGroups,
  supportedLanguages,
} from '../../data/navigation';

type DropdownKey = 'products' | 'solutions' | 'currencies' | 'developers' | 'language' | null;

const productPaths = new Set([
  '/products',
  '/accept-crypto',
  '/products/payment-links',
  '/solutions/invoices',
  '/solutions/payment-buttons',
  '/solutions/payment-widgets',
  '/solutions/subscriptions',
  '/solutions/mass-payouts',
  '/solutions/donations',
  '/solutions/pos',
]);

const solutionPaths = new Set([
  '/solutions/ecommerce',
  '/solutions/saas',
  '/solutions/digital-services',
  '/solutions/gaming',
  '/solutions/online-businesses',
  '/solutions/nonprofits',
]);

const developerPaths = new Set([
  '/docs',
  '/docs/api',
  '/docs/integrations',
  '/docs/webhooks',
  '/docs/sandbox',
  '/crypto-api',
  '/faq',
  '/contact',
]);

const iconMap: Record<NavIconKey, React.ComponentType<{ className?: string }>> = {
  wallet: Wallet,
  link: Link2,
  'mouse-pointer': MousePointerClick,
  'layout-grid': LayoutGrid,
  smartphone: Smartphone,
  'file-text': FileText,
  repeat: Repeat,
  send: Send,
  heart: HeartHandshake,
  layers: Layers,
  'shopping-bag': ShoppingBag,
  cpu: Cpu,
  briefcase: Briefcase,
  gamepad: Gamepad2,
  globe: Globe,
  'book-open': BookOpen,
  terminal: Terminal,
  puzzle: Puzzle,
  webhook: Webhook,
  code: Code2,
  flask: FlaskConical,
  'help-circle': HelpCircle,
  'life-buoy': LifeBuoy,
  coins: Coins,
  network: Network,
};

function NavItemIcon({ icon }: { icon: NavIconKey }): JSX.Element {
  const Icon = iconMap[icon];
  return <Icon className="mt-0.5 h-4 w-4 shrink-0 text-black dark:text-white" />;
}

export function PublicLayout({ children }: { children: React.ReactNode }): JSX.Element {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<DropdownKey>('products');
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [language, setLanguage] = useState<string>(() => {
    try {
      return localStorage.getItem('crexena_lang') || 'EN';
    } catch {
      return 'EN';
    }
  });
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastHoverOpenRef = useRef<{ key: DropdownKey; at: number }>({ key: null, at: 0 });

  const handleTriggerMouseEnter = (key: Exclude<DropdownKey, null>) => {
    if (openDropdown !== key) {
      lastHoverOpenRef.current = { key, at: Date.now() };
      setOpenDropdown(key);
    }
  };

  const handleTriggerClick = (key: Exclude<DropdownKey, null>) => {
    if (openDropdown === key) {
      const justOpenedByHover =
        lastHoverOpenRef.current.key === key && Date.now() - lastHoverOpenRef.current.at < 400;
      if (!justOpenedByHover) {
        setOpenDropdown(null);
      }
      return;
    }
    setOpenDropdown(key);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (openDropdown) {
          const current = openDropdown;
          setOpenDropdown(null);
          triggerRefs.current[current]?.focus();
        } else if (mobileOpen) {
          setMobileOpen(false);
        }
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown, mobileOpen]);

  const handleSelectLanguage = (code: string) => {
    setLanguage(code);
    try {
      localStorage.setItem('crexena_lang', code);
    } catch {
      // ignore storage failure
    }
    setOpenDropdown(null);
  };

  const handleMenuKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (
      event.key !== 'ArrowDown' &&
      event.key !== 'ArrowUp' &&
      event.key !== 'Home' &&
      event.key !== 'End'
    ) {
      return;
    }
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('a, button'));
    if (items.length === 0) return;
    event.preventDefault();
    const activeIndex = items.indexOf(document.activeElement as HTMLElement);
    if (event.key === 'Home') {
      items[0].focus();
      return;
    }
    if (event.key === 'End') {
      items[items.length - 1].focus();
      return;
    }
    const nextIndex =
      event.key === 'ArrowDown'
        ? (activeIndex + 1) % items.length
        : (activeIndex - 1 + items.length) % items.length;
    items[nextIndex].focus();
  };

  const isProductsActive = productPaths.has(location.pathname);
  const isSolutionsActive = solutionPaths.has(location.pathname);
  const isCurrenciesActive = location.pathname.startsWith('/currencies');
  const isPricingActive = location.pathname === '/pricing';
  const isDevelopersActive = developerPaths.has(location.pathname);

  const navLinkClass = (active: boolean) =>
    `relative py-1.5 text-sm font-semibold transition-colors whitespace-nowrap ${
      active
        ? 'text-[var(--text-primary)] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[var(--brand-text)]'
        : 'text-[var(--text-secondary)] hover:text-[var(--brand-text)]'
    }`;

  const renderGroupedMenu = ({
    groups,
    alignRight = false,
    id,
    footerLeftIcon,
    footerLeftLabel,
    footerRightLabel,
    footerRightTo,
  }: {
    groups: NavGroup[];
    alignRight?: boolean;
    id: string;
    footerLeftIcon: NavIconKey;
    footerLeftLabel: string;
    footerRightLabel: string;
    footerRightTo: string;
  }) => {
    const FooterIcon = iconMap[footerLeftIcon];
    return (
      <div
        id={id}
        role="menu"
        onKeyDown={handleMenuKeyDown}
        className={`absolute top-full z-50 pt-3 ${alignRight ? 'right-0' : 'left-0'}`}
      >
        <div className="w-[620px] max-w-[calc(100vw-2rem)] rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 shadow-[0_24px_56px_rgba(5,35,28,0.18)]">
          <div className="grid grid-cols-2 gap-4">
            {groups.map((group) => (
              <div key={group.heading} className="space-y-1">
                <div className="px-2.5 pb-1.5 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
                  {group.heading}
                </div>
                {group.items.map((item) => {
                  const active = location.pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      onClick={() => setOpenDropdown(null)}
                      className={`group flex items-start gap-3 rounded-xl px-2.5 py-2 transition-colors ${
                        active
                          ? 'bg-[var(--bg-subtle)] text-[var(--brand-text)]'
                          : 'hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      <NavItemIcon icon={item.icon} />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[var(--text-primary)]">
                          {item.label}
                        </div>
                        <div className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                          {item.description}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-[var(--border-color)] pt-3 px-2">
            <span className="inline-flex items-center gap-2 text-xs font-bold text-[var(--text-secondary)]">
              <FooterIcon className="h-4 w-4 shrink-0 text-black dark:text-white" />
              <span>{footerLeftLabel}</span>
            </span>
            <Link
              to={footerRightTo}
              role="menuitem"
              onClick={() => setOpenDropdown(null)}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold text-[var(--brand-text)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              <span>{footerRightLabel}</span>
              <ChevronRight className="h-3.5 w-3.5 text-black dark:text-white" />
            </Link>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Floating pill navbar */}
      <header ref={headerRef} className="fixed inset-x-0 top-4 z-40 px-4 sm:px-6 lg:px-8">
        <div
          style={{ borderRadius: '9999px' }}
          className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full border px-5 backdrop-blur-xl transition-all duration-200 sm:px-7 ${
            scrolled || mobileOpen
              ? 'border-[#C5DDD4] bg-white/95 shadow-[0_18px_44px_rgba(5,35,28,0.18)] dark:border-[#144D3E] dark:bg-[#05231C]/95'
              : 'border-white/90 bg-white/90 shadow-[0_14px_38px_rgba(5,35,28,0.14)] dark:border-[#144D3E] dark:bg-[#05231C]/90'
          }`}
        >
          <div className="flex items-center gap-3 pl-1">
            <Link to="/" className="focus:outline-none">
              <PaynodeLogo />
            </Link>
          </div>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-4 xl:gap-7 lg:flex">
            {/* Products */}
            <div
              className="relative"
              onMouseEnter={() => handleTriggerMouseEnter('products')}
              onMouseLeave={() => setOpenDropdown((prev) => (prev === 'products' ? null : prev))}
            >
              <button
                ref={(el) => {
                  triggerRefs.current.products = el;
                }}
                type="button"
                aria-haspopup="true"
                aria-expanded={openDropdown === 'products'}
                aria-controls="nav-menu-products"
                onClick={() => handleTriggerClick('products')}
                className={`inline-flex items-center gap-1 ${navLinkClass(isProductsActive)}`}
              >
                <span>Products</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-black dark:text-white transition-transform ${
                    openDropdown === 'products' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openDropdown === 'products' &&
                renderGroupedMenu({
                  groups: productsNavGroups,
                  id: 'nav-menu-products',
                  footerLeftIcon: 'layers',
                  footerLeftLabel: 'CREXENA Payment Products',
                  footerRightLabel: 'View All Products',
                  footerRightTo: '/products',
                })}
            </div>

            {/* Solutions */}
            <div
              className="relative"
              onMouseEnter={() => handleTriggerMouseEnter('solutions')}
              onMouseLeave={() => setOpenDropdown((prev) => (prev === 'solutions' ? null : prev))}
            >
              <button
                ref={(el) => {
                  triggerRefs.current.solutions = el;
                }}
                type="button"
                aria-haspopup="true"
                aria-expanded={openDropdown === 'solutions'}
                aria-controls="nav-menu-solutions"
                onClick={() => handleTriggerClick('solutions')}
                className={`inline-flex items-center gap-1 ${navLinkClass(isSolutionsActive)}`}
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-black dark:text-white transition-transform ${
                    openDropdown === 'solutions' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openDropdown === 'solutions' &&
                renderGroupedMenu({
                  groups: solutionsNavGroups,
                  id: 'nav-menu-solutions',
                  footerLeftIcon: 'globe',
                  footerLeftLabel: 'Industry Payment Workflows',
                  footerRightLabel: 'Explore All Products',
                  footerRightTo: '/products',
                })}
            </div>

            {/* Currencies Showcase Dropdown (Reference-Inspired Icon Grid) */}
            <div
              className="relative"
              onMouseEnter={() => handleTriggerMouseEnter('currencies')}
              onMouseLeave={() => setOpenDropdown((prev) => (prev === 'currencies' ? null : prev))}
            >
              <button
                ref={(el) => {
                  triggerRefs.current.currencies = el;
                }}
                type="button"
                aria-haspopup="true"
                aria-expanded={openDropdown === 'currencies'}
                aria-controls="nav-menu-currencies"
                onClick={() => handleTriggerClick('currencies')}
                className={`inline-flex items-center gap-1 ${navLinkClass(isCurrenciesActive)}`}
              >
                <span>Currencies</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-black dark:text-white transition-transform ${
                    openDropdown === 'currencies' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openDropdown === 'currencies' && (
                <div
                  id="nav-menu-currencies"
                  role="menu"
                  onKeyDown={handleMenuKeyDown}
                  className="absolute left-0 top-full z-50 pt-3"
                >
                  <div className="w-[460px] max-w-[calc(100vw-2rem)] rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-[0_24px_56px_rgba(5,35,28,0.18)]">
                    {/* Header with black icon without background */}
                    <div className="mb-4 flex items-center justify-between">
                      <div className="inline-flex items-center gap-2">
                        <Scale className="h-4 w-4 shrink-0 text-black dark:text-white" />
                        <span className="text-sm font-extrabold text-[var(--brand-text)]">
                          Multi-Network Assets
                        </span>
                      </div>
                      <span className="rounded-lg bg-[var(--bg-subtle)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                        8 Chains · 14 Assets
                      </span>
                    </div>

                    {/* 3-Column Coin Grid with Official Crypto SVG Logos */}
                    <div className="grid grid-cols-3 gap-2">
                      {currenciesShowcaseItems.map((coin) => (
                        <Link
                          key={coin.symbol}
                          to={coin.to}
                          role="menuitem"
                          onClick={() => setOpenDropdown(null)}
                          className="flex items-center gap-2.5 rounded-xl px-2 py-2 transition-colors hover:bg-[var(--bg-subtle)]"
                        >
                          <CryptoLogo symbol={coin.symbol} name={coin.name} size={30} />
                          <div className="min-w-0 leading-tight">
                            <div className="truncate text-xs font-bold text-[var(--text-primary)]">
                              {coin.name}
                            </div>
                            <div className="text-[10px] font-semibold uppercase text-[var(--text-muted)]">
                              {coin.symbol}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>

                    {/* Footer Action Row */}
                    <div className="mt-4 flex items-center justify-between border-t border-[var(--border-color)] pt-3">
                      <Link
                        to="/currencies/networks"
                        role="menuitem"
                        onClick={() => setOpenDropdown(null)}
                        className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-xs font-bold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--brand-text)]"
                      >
                        <Network className="h-4 w-4 shrink-0 text-black dark:text-white" />
                        <span>Supported Networks</span>
                      </Link>
                      <Link
                        to="/currencies"
                        role="menuitem"
                        onClick={() => setOpenDropdown(null)}
                        className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-[var(--brand-text)] transition-colors hover:bg-[var(--bg-subtle)]"
                      >
                        <span>All Supported Currencies</span>
                        <ChevronRight className="h-3.5 w-3.5 text-black dark:text-white" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Pricing */}
            <Link to="/pricing" className={navLinkClass(isPricingActive)}>
              Pricing
            </Link>

            {/* Developers */}
            <div
              className="relative"
              onMouseEnter={() => handleTriggerMouseEnter('developers')}
              onMouseLeave={() => setOpenDropdown((prev) => (prev === 'developers' ? null : prev))}
            >
              <button
                ref={(el) => {
                  triggerRefs.current.developers = el;
                }}
                type="button"
                aria-haspopup="true"
                aria-expanded={openDropdown === 'developers'}
                aria-controls="nav-menu-developers"
                onClick={() => handleTriggerClick('developers')}
                className={`inline-flex items-center gap-1 ${navLinkClass(isDevelopersActive)}`}
              >
                <span>Developers</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-black dark:text-white transition-transform ${
                    openDropdown === 'developers' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openDropdown === 'developers' &&
                renderGroupedMenu({
                  groups: developersNavGroups,
                  alignRight: true,
                  id: 'nav-menu-developers',
                  footerLeftIcon: 'code',
                  footerLeftLabel: 'OpenAPI 3.0 & Sandbox Ready',
                  footerRightLabel: 'Read Documentation',
                  footerRightTo: '/docs',
                })}
            </div>
          </nav>

          {/* Right-side actions */}
          <div className="hidden items-center gap-2.5 lg:flex">
            {/* Language Selector */}
            <div className="relative">
              <button
                ref={(el) => {
                  triggerRefs.current.language = el;
                }}
                type="button"
                aria-label="Select language"
                aria-haspopup="true"
                aria-expanded={openDropdown === 'language'}
                aria-controls="nav-menu-language"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'language' ? null : 'language'))
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[#00674F]"
              >
                <Globe className="h-3.5 w-3.5 text-black dark:text-white" />
                <span>{language}</span>
                <ChevronDown className="h-3 w-3 text-black dark:text-white" />
              </button>
              {openDropdown === 'language' && (
                <div
                  id="nav-menu-language"
                  role="menu"
                  onKeyDown={handleMenuKeyDown}
                  className="absolute right-0 top-full z-50 pt-3"
                >
                  <div className="w-56 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-2.5 shadow-[0_24px_56px_rgba(5,35,28,0.18)]">
                    <div className="mb-1.5 px-2 pb-1 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
                      Interface Language
                    </div>
                    {supportedLanguages.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        role="menuitem"
                        onClick={() => handleSelectLanguage(lang.code)}
                        className="flex w-full items-center justify-between rounded-xl bg-[var(--bg-subtle)] px-3 py-2 text-left text-xs font-bold text-[var(--brand-text)]"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Globe className="h-3.5 w-3.5 text-black dark:text-white" />
                          <span>{lang.label}</span>
                        </span>
                        <span className="text-[10px] uppercase">{lang.status}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <ThemeToggle compact />

            {isAuthenticated ? (
              <>
                <Link to={isAdmin ? '/admin' : '/dashboard'}>
                  <Button variant="outline" size="sm" className="rounded-full px-4">
                    {isAdmin ? 'Admin Console' : user?.profile?.fullName || 'Dashboard'}
                  </Button>
                </Link>
                <Button variant="navy" size="sm" className="rounded-full px-4" onClick={() => void logout()}>
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link
                  to="/auth/login"
                  className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 text-xs font-bold text-[var(--text-primary)] shadow-sm transition-all hover:border-[#00674F] hover:text-[#00674F] dark:hover:border-[#19B77A] dark:hover:text-[#19B77A]"
                >
                  <LogIn className="h-4 w-4 text-[#00A870] dark:text-[#19B77A]" />
                  <span>Merchant Login</span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-xl bg-[#00674F] px-4 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#00523E] dark:border dark:border-[#19B77A]/35 dark:bg-[#00674F] dark:text-white dark:hover:bg-[#008264]"
                >
                  <span>Schedule Demo</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle compact />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle mobile navigation"
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Collapsible Navigation */}
        {mobileOpen && (
          <div className="mx-auto mt-2 max-h-[80vh] max-w-7xl overflow-y-auto rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 shadow-2xl lg:hidden">
            <div className="space-y-3">
              {/* Collapsible Products */}
              <div className="overflow-hidden rounded-xl border border-[var(--border-color)]">
                <button
                  type="button"
                  aria-expanded={mobileSection === 'products'}
                  onClick={() =>
                    setMobileSection((prev) => (prev === 'products' ? null : 'products'))
                  }
                  className="flex w-full items-center justify-between bg-[var(--bg-subtle)] px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]"
                >
                  <span>Products</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileSection === 'products' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileSection === 'products' && (
                  <div className="grid grid-cols-1 gap-1.5 p-2 sm:grid-cols-2">
                    {[
                      ...productsNavGroups.flatMap((g) => g.items),
                      {
                        label: 'View All Products',
                        to: '/products',
                        description: '',
                        icon: 'layers' as NavIconKey,
                      },
                    ].map((item) => {
                      const Icon = iconMap[item.icon];
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="flex items-center gap-2.5 rounded-lg border border-[var(--border-color)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[#00674F]"
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0 text-black dark:text-white" />
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Collapsible Solutions */}
              <div className="overflow-hidden rounded-xl border border-[var(--border-color)]">
                <button
                  type="button"
                  aria-expanded={mobileSection === 'solutions'}
                  onClick={() =>
                    setMobileSection((prev) => (prev === 'solutions' ? null : 'solutions'))
                  }
                  className="flex w-full items-center justify-between bg-[var(--bg-subtle)] px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]"
                >
                  <span>Solutions</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileSection === 'solutions' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileSection === 'solutions' && (
                  <div className="grid grid-cols-1 gap-1.5 p-2 sm:grid-cols-2">
                    {solutionsNavGroups.flatMap((g) => g.items).map((item) => {
                      const Icon = iconMap[item.icon];
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="flex items-center gap-2.5 rounded-lg border border-[var(--border-color)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[#00674F]"
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0 text-black dark:text-white" />
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Collapsible Currencies */}
              <div className="overflow-hidden rounded-xl border border-[var(--border-color)]">
                <button
                  type="button"
                  aria-expanded={mobileSection === 'currencies'}
                  onClick={() =>
                    setMobileSection((prev) => (prev === 'currencies' ? null : 'currencies'))
                  }
                  className="flex w-full items-center justify-between bg-[var(--bg-subtle)] px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]"
                >
                  <span>Currencies</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileSection === 'currencies' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileSection === 'currencies' && (
                  <div className="grid grid-cols-1 gap-1.5 p-2 sm:grid-cols-2">
                    {currenciesNavItems.map((item) => {
                      const Icon = iconMap[item.icon];
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="flex items-center gap-2.5 rounded-lg border border-[var(--border-color)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[#00674F]"
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0 text-black dark:text-white" />
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Direct Pricing Link */}
              <Link
                to="/pricing"
                className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]"
              >
                <span>Pricing</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              {/* Collapsible Developers */}
              <div className="overflow-hidden rounded-xl border border-[var(--border-color)]">
                <button
                  type="button"
                  aria-expanded={mobileSection === 'developers'}
                  onClick={() =>
                    setMobileSection((prev) => (prev === 'developers' ? null : 'developers'))
                  }
                  className="flex w-full items-center justify-between bg-[var(--bg-subtle)] px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]"
                >
                  <span>Developers</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileSection === 'developers' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileSection === 'developers' && (
                  <div className="grid grid-cols-1 gap-1.5 p-2 sm:grid-cols-2">
                    {developersNavGroups.flatMap((g) => g.items).map((item) => {
                      const Icon = iconMap[item.icon];
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="flex items-center gap-2.5 rounded-lg border border-[var(--border-color)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[#00674F]"
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0 text-black dark:text-white" />
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Language & Auth Actions */}
              <div className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] px-3 py-2 text-xs">
                <span className="font-semibold text-[var(--text-secondary)]">Language</span>
                <span className="inline-flex items-center gap-1.5 font-bold text-[var(--text-primary)]">
                  <Globe className="h-3.5 w-3.5 text-black dark:text-white" />
                  English ({language})
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {isAuthenticated ? (
                  <>
                    <Link to={isAdmin ? '/admin' : '/dashboard'}>
                      <Button variant="outline" className="w-full rounded-xl">
                        {isAdmin ? 'Admin Console' : 'Dashboard'}
                      </Button>
                    </Link>
                    <Button variant="navy" className="w-full rounded-xl" onClick={() => void logout()}>
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/auth/login"
                      className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 text-xs font-bold text-[var(--text-primary)] shadow-sm transition-all hover:border-[#00674F]"
                    >
                      <LogIn className="h-4 w-4 text-[#00A870] dark:text-[#19B77A]" />
                      <span>Merchant Login</span>
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#00674F] px-4 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#00523E]"
                    >
                      <span>Schedule Demo</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* 4-Column Deep Forest Footer */}
      <footer className="relative overflow-hidden bg-[#041B15] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Column 1 — CREXENA */}
            <div>
              <PaynodeLogo inverse />
              <p className="mt-3 text-xs leading-relaxed text-[#B3DDD0]">
                CREXENA is a cryptocurrency payment gateway enabling businesses to accept, process,
                and manage crypto payments through REST APIs and merchant tools.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-white/85">
                <li>
                  <Link to="/accept-crypto" className="hover:text-[#19B77A]">
                    Accept Crypto Payments
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="hover:text-[#19B77A]">
                    Products
                  </Link>
                </li>
                <li>
                  <Link to="/pricing" className="hover:text-[#19B77A]">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2 — Products */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#B3DDD0]">
                Products
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-white/80">
                <li>
                  <Link to="/solutions/invoices" className="hover:text-[#19B77A]">
                    Payment Invoices
                  </Link>
                </li>
                <li>
                  <Link to="/products/payment-links" className="hover:text-[#19B77A]">
                    Payment Links
                  </Link>
                </li>
                <li>
                  <Link to="/solutions/payment-buttons" className="hover:text-[#19B77A]">
                    Payment Buttons
                  </Link>
                </li>
                <li>
                  <Link to="/solutions/payment-widgets" className="hover:text-[#19B77A]">
                    Payment Widgets
                  </Link>
                </li>
                <li>
                  <Link to="/solutions/subscriptions" className="hover:text-[#19B77A]">
                    Recurring Payments
                  </Link>
                </li>
                <li>
                  <Link to="/solutions/mass-payouts" className="hover:text-[#19B77A]">
                    Mass Payouts
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3 — Developers & Resources */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#B3DDD0]">
                Developers &amp; Resources
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-white/80">
                <li>
                  <Link to="/docs" className="hover:text-[#19B77A]">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link to="/docs/api" className="hover:text-[#19B77A]">
                    API Reference
                  </Link>
                </li>
                <li>
                  <Link to="/docs/integrations" className="hover:text-[#19B77A]">
                    Integration Guides
                  </Link>
                </li>
                <li>
                  <Link to="/currencies" className="hover:text-[#19B77A]">
                    Supported Currencies
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-[#19B77A]">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-[#19B77A]">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link to="/security" className="hover:text-[#19B77A]">
                    Security
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4 — Company */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#B3DDD0]">
                Company
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-white/80">
                <li>
                  <Link to="/about" className="hover:text-[#19B77A]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#19B77A]">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link to="/legal/terms" className="hover:text-[#19B77A]">
                    Terms and Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/legal/privacy" className="hover:text-[#19B77A]">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
              <div className="mt-5 border-t border-white/10 pt-3 text-[11px] text-white/70">
                Integration Support:{' '}
                <a href="mailto:integrations@crexena.io" className="text-[#19B77A] hover:underline">
                  integrations@crexena.io
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/65">
            <span>© {new Date().getFullYear()} CREXENA. All rights reserved.</span>
            <div className="flex items-center gap-4">
              <span>Cryptocurrency Payment Gateway · Double-Entry Ledger</span>
              <span className="inline-flex items-center gap-1.5 border border-white/20 px-2.5 py-1 text-[11px] text-white/85">
                <Globe className="h-3 w-3 text-[#19B77A]" />
                English ({language})
              </span>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden text-center text-[72px] font-extrabold leading-none tracking-widest text-white/[0.04] sm:text-[130px] lg:text-[180px]"
        >
          CREXENA
        </div>
      </footer>
    </div>
  );
}
