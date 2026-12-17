import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogOut,
  ShieldAlert,
  Users,
  FileCheck2,
  Activity,
  Scale,
  Coins,
  KeySquare,
  LifeBuoy,
  ScrollText,
  Settings2,
  Menu,
  X,
  ChevronLeft,
} from 'lucide-react';
import { PaynodeLogo } from './PaynodeLogo';
import { ThemeToggle, Badge, Button } from '../ui';
import { useAuth } from '../../contexts/AuthContext';

const adminNavItems = [
  { label: 'Admin Overview', to: '/admin', icon: ShieldAlert },
  { label: 'Users & Roles', to: '/admin/users', icon: Users },
  { label: 'KYC Reviews', to: '/admin/kyc', icon: FileCheck2 },
  { label: 'Payment Monitor', to: '/admin/payments', icon: Activity },
  { label: 'Reconciliation', to: '/admin/reconciliation', icon: Scale },
  { label: 'Currencies & Fees', to: '/admin/currencies', icon: Coins },
  { label: 'Providers & Webhooks', to: '/admin/providers', icon: KeySquare },
  { label: 'Support Queue', to: '/admin/support', icon: LifeBuoy },
  { label: 'Audit Logs', to: '/admin/audit-logs', icon: ScrollText },
  { label: 'Platform Settings', to: '/admin/settings', icon: Settings2 },
];

export function AdminLayout({ children }: { children: React.ReactNode }): JSX.Element {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/auth/login', { replace: true });
  };

  const renderNav = (onNavigate?: () => void) => (
    <nav aria-label="Admin Navigation" className="flex-1 overflow-y-auto px-3 py-4">
      <div className="mb-2 px-2 text-[10px] font-bold uppercase tracking-widest text-[#B3DDD0]/70">
        Operations & RBAC
      </div>
      <div className="space-y-0.5">
        {adminNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={`flex items-center gap-3 border px-3 py-2 text-xs font-semibold transition-colors ${
                isActive
                  ? 'border-[#19B77A] bg-[#00674F] text-white'
                  : 'border-transparent text-[#B3DDD0] hover:border-[#144D3E] hover:bg-[#082A21] hover:text-white'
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
      {/* Deep Forest Admin Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-[#144D3E] bg-[#05231C] text-white lg:flex">
        <div className="flex h-16 items-center justify-between border-b border-[#144D3E] px-4">
          <Link to="/">
            <PaynodeLogo inverse />
          </Link>
          <Badge variant="success">ADMIN</Badge>
        </div>
        {renderNav()}
        <div className="border-t border-[#144D3E] p-3">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 border border-[#144D3E] px-3 py-2 text-xs font-semibold text-[#B3DDD0] hover:border-[#00674F] hover:text-white"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Merchant Shell
          </Link>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-[#144D3E] bg-[#05231C] text-white">
            <div className="flex h-16 items-center justify-between border-b border-[#144D3E] px-4">
              <PaynodeLogo inverse />
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close admin sidebar"
                className="border border-[#144D3E] p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderNav(() => setSidebarOpen(false))}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-surface)] px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin navigation"
              className="flex h-9 w-9 items-center justify-center border border-[var(--border-color)] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <Badge variant="info">RBAC OPERATIONS SHELL</Badge>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs font-semibold text-[var(--text-secondary)] md:inline">
              {user?.email} ({user?.roles.join(', ')})
            </span>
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
