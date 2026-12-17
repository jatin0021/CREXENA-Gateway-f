import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { Button, Card, Skeleton } from '../ui';

function AuthLoadingScreen(): JSX.Element {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] p-6">
      <div className="w-full max-w-md border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 space-y-4">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  );
}

export function ProtectedRoute({ children }: { children: React.ReactNode }): JSX.Element {
  const { isAuthenticated, isInitializing } = useAuth();
  const location = useLocation();

  if (isInitializing) return <AuthLoadingScreen />;

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
}

export function RoleGuard({
  allowedRoles,
  children,
}: {
  allowedRoles: string[];
  children: React.ReactNode;
}): JSX.Element {
  const { user, isInitializing } = useAuth();

  if (isInitializing) return <AuthLoadingScreen />;

  const hasRole = Boolean(user?.roles.some((r) => allowedRoles.includes(r)));

  if (!hasRole) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] p-4">
        <div className="w-full max-w-md">
          <Card title="403 — Access Restricted" subtitle="Insufficient RBAC privileges">
            <div className="flex items-start gap-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" />
              <span>
                Your account ({user?.email}) holds role(s){' '}
                <strong className="text-[var(--text-primary)]">
                  {user?.roles.join(', ') || 'NONE'}
                </strong>
                , which is not permitted to access this operations console.
              </span>
            </div>
            <div className="mt-5 flex gap-3">
              <Link to="/dashboard">
                <Button variant="primary" size="sm">
                  Return to Merchant Dashboard
                </Button>
              </Link>
              <Link to="/">
                <Button variant="outline" size="sm">
                  Public Home
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

export function PublicOnlyRoute({ children }: { children: React.ReactNode }): JSX.Element {
  const { isAuthenticated, isInitializing, isAdmin } = useAuth();

  if (isInitializing) return <AuthLoadingScreen />;

  if (isAuthenticated) {
    return <Navigate to={isAdmin ? '/admin' : '/dashboard'} replace />;
  }

  return <>{children}</>;
}
