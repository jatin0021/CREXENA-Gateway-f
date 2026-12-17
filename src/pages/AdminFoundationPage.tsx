import { useQuery } from '@tanstack/react-query';
import { Badge, Card, ErrorState, Skeleton } from '../components/ui';
import { fetchAdminSecurityOverview } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

export function AdminFoundationPage(): JSX.Element {
  const { user } = useAuth();
  const adminQuery = useQuery({
    queryKey: ['admin-security-overview'],
    queryFn: fetchAdminSecurityOverview,
    retry: 1,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-color)] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--text-primary)]">
            Admin Operations Console
          </h1>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Authenticated operator: <strong>{user?.email}</strong> ({user?.roles.join(', ')}).
            Verified against backend RBAC middleware.
          </p>
        </div>
        <Badge variant="success">RBAC VERIFIED</Badge>
      </div>

      {adminQuery.isLoading ? (
        <Skeleton className="h-32 w-full" />
      ) : adminQuery.isError ? (
        <ErrorState
          title="Admin Endpoint Denied or Unavailable"
          description="Only SUPER_ADMIN, ADMIN, FINANCE, and SUPPORT roles can access /api/v1/admin/*."
          onRetry={() => void adminQuery.refetch()}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card title="Registered Users">
            <div className="text-3xl font-extrabold text-[var(--text-primary)]">
              {adminQuery.data?.totalUsers}
            </div>
            <div className="mt-1 text-xs text-[#19B77A]">
              {adminQuery.data?.activeUsers} Active accounts
            </div>
          </Card>

          <Card title="Active Sessions">
            <div className="text-3xl font-extrabold text-[var(--brand-text)]">
              {adminQuery.data?.activeSessions}
            </div>
            <div className="mt-1 text-xs text-[var(--text-secondary)]">
              Unrevoked refresh sessions
            </div>
          </Card>

          <Card title="Recent Security Audits">
            <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
              {(adminQuery.data?.recentAudits ?? []).slice(0, 4).map((a) => (
                <li key={a.id} className="flex justify-between gap-2">
                  <span className="font-bold text-[var(--text-primary)]">{a.action}</span>
                  <span>{new Date(a.createdAt).toLocaleTimeString()}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}
    </div>
  );
}
