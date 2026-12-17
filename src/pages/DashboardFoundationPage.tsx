import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { Card, Badge, Button, Skeleton, ErrorState } from '../components/ui';
import { fetchSystemHealth } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

export function DashboardFoundationPage(): JSX.Element {
  const { user } = useAuth();
  const healthQuery = useQuery({
    queryKey: ['system-health'],
    queryFn: fetchSystemHealth,
    retry: 1,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-color)] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--text-primary)]">
            Merchant Dashboard Overview
          </h1>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Signed in as <strong>{user?.email}</strong> ({user?.roles.join(', ')}). Full
            merchant analytics and payment modules will arrive in Phases 5–7.
          </p>
        </div>
        <Link to="/dashboard/security">
          <Button variant="primary" size="sm" leftIcon={<ShieldCheck className="h-3.5 w-3.5" />}>
            Account Security & 2FA
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card title="Authenticated Session">
          <div className="space-y-2 text-xs">
            <Badge variant="success">{user?.status}</Badge>
            <div className="text-[var(--text-secondary)]">
              Name: <strong>{user?.profile?.fullName || '—'}</strong>
            </div>
            <div className="text-[var(--text-secondary)]">
              KYC Status: <strong>{user?.kycStatus}</strong> · 2FA:{' '}
              <strong>{user?.twoFactorEnabled ? 'Enabled' : 'Disabled'}</strong>
            </div>
          </div>
        </Card>

        <Card title="PostgreSQL 18 Status">
          {healthQuery.isLoading ? (
            <Skeleton className="h-10 w-full" />
          ) : healthQuery.isError ? (
            <ErrorState
              title="API Unreachable"
              description="Ensure backend is running on port 5000."
              onRetry={() => void healthQuery.refetch()}
            />
          ) : (
            <div className="space-y-2">
              <Badge variant="success">CONNECTED</Badge>
              <div className="text-xs text-[var(--text-secondary)]">
                Latency: {healthQuery.data?.data.database.latencyMs}ms · Mode:{' '}
                {healthQuery.data?.data.gatewayMode}
              </div>
            </div>
          )}
        </Card>

        <Card title="RBAC Access Scope">
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            Roles: <strong>{user?.roles.join(', ')}</strong>. Backend JWT + active session checks
            govern all protected merchant routes.
          </p>
        </Card>
      </div>
    </div>
  );
}
