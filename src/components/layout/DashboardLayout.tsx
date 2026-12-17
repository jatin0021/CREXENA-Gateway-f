import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogOut,
  LayoutDashboard,
  CreditCard,
  FileText,
  Send,
  Repeat,
  Link2,
  Blocks,
  Code2,
  Coins,
  History,
  BarChart3,
  Users,
  Webhook,
  KeyRound,
  UserPlus,
  ShieldCheck,
  Settings,
  LifeBuoy,
  Menu,
  X,
  ChevronLeft,
} from 'lucide-react';
import { PaynodeLogo } from './PaynodeLogo';
import { ThemeToggle, Badge, Button } from '../ui';
import { useAuth } from '../../contexts/AuthContext';

const dashboardNavItems = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Payments', to: '/dashboard/payments', icon: CreditCard },
  { label: 'Invoices', to: '/dashboard/invoices', icon: FileText },
  { label: 'Payouts', to: '/dashboard/payouts', icon: Send },
  { label: 'Subscriptions', to: '/dashboard/subscriptions', icon: Repeat },
  { label: 'Payment Links', to: '/dashboard/payment-links', icon: Link2 },
  { label: 'Payment Widgets', to: '/dashboard/widgets', icon: Blocks },
  { label: 'API Integration', to: '/dashboard/api-integration', icon: Code2 },
  { label: 'Currencies', to: '/dashboard/currencies', icon: Coins },
  { label: 'Transaction History', to: '/dashboard/transactions', icon: History },
  { label: 'Analytics', to: '/dashboard/analytics', icon: BarChart3 },
  { label: 'Customers', to: '/dashboard/customers', icon: Users },
  { label: 'Webhooks', to: '/dashboard/webhooks', icon: Webhook },
  { label: 'API Keys', to: '/dashboard/api-keys', icon: KeyRound },
  { label: 'Team Management', to: '/dashboard/team', icon: UserPlus },
  { label: 'Security', to: '/dashboard/security', icon: ShieldCheck },
  { label: 'Settings', to: '/dashboard/settings', icon: Settings },
  { label: 'Support', to: '/dashboard/support', icon: LifeBuoy },
];

export function DashboardLayout({ children }: { children: React.ReactNode }): JSX.Element {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/auth/login', { replace: true });
  };

  const renderNav = (onNavigate?: () => void) => (
    <nav aria-label="Dashboard Navigation" className="flex-1 overflow-y-auto px-3 py-4">
      <div className="mb-2 px-2 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
        Merchant Modules (18)
      </div>
      <div className="space-y-0.5">
        {dashboardNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={`flex items-center gap-3 border px-3 py-2 text-xs font-semibold transition-colors ${
                isActive
                  ? 'border-[#00674F] bg-[var(--bg-subtle)] text-[var(--brand-text)]'
                  : 'border-transparent text-[var(--text-secondary)] hover:border-[var(--border-color)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-[var(--border-color)] bg-[var(--bg-surface)] lg:flex">
        <div className="flex h-16 items-center justify-between border-b border-[var(--border-color)] px-4">
          <Link to="/">
            <PaynodeLogo />
          </Link>
        </div>
        {renderNav()}
        <div className="border-t border-[var(--border-color)] p-3">
          <Link
            to="/"
            className="flex items-center gap-2 border border-[var(--border-color)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:border-[#00674F] hover:text-[var(--brand-text)]"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Back to Public Site
          </Link>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-[var(--border-color)] bg-[var(--bg-surface)]">
            <div className="flex h-16 items-center justify-between border-b border-[var(--border-color)] px-4">
              <PaynodeLogo />
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close sidebar"
                className="border border-[var(--border-color)] p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderNav(() => setSidebarOpen(false))}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-surface)] px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
              className="flex h-9 w-9 items-center justify-center border border-[var(--border-color)] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <Badge variant="sandbox">SANDBOX MODE</Badge>
            <span className="hidden text-xs font-medium text-[var(--text-muted)] sm:inline">
              Merchant Workspace Shell
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs font-semibold text-[var(--text-secondary)] md:inline">
              {user?.email}
            </span>
            {isAdmin && (
              <Link
                to="/admin"
                className="border border-[var(--border-color)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:border-[#00674F] hover:text-[var(--brand-text)]"
              >
                Admin Console
              </Link>
            )}
            <ThemeToggle />
            <Button
              variant="outline"
              size="sm"
              leftIcon={<LogOut className="h-3.5 w-3.5" />}
              onClick={() => void handleLogout()}
            >
              Sign Out
            </Button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
