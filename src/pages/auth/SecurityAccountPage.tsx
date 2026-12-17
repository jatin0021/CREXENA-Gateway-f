import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { KeyRound, LogOut, ShieldCheck, Smartphone, Trash2 } from 'lucide-react';
import {
  changePassword,
  disableTwoFactor,
  enableTwoFactor,
  fetchLoginHistory,
  fetchSessions,
  LoginHistoryDto,
  revokeOtherSessions,
  revokeSession,
  setupTwoFactor,
  updateUserProfile,
  UserSessionDto,
} from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import {
  Badge,
  Button,
  Card,
  DataTable,
  Input,
  Skeleton,
  TableColumn,
} from '../../components/ui';

export function SecurityAccountPage(): JSX.Element {
  const { user, refreshUser } = useAuth();
  const { pushToast } = useToast();

  // Profile form state
  const [fullName, setFullName] = useState(user?.profile?.fullName || '');
  const [companyName, setCompanyName] = useState(user?.profile?.companyName || '');
  const [savingProfile, setSavingProfile] = useState(false);

  // Change password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);

  // 2FA state
  const [setupData, setSetupData] = useState<{ otpauthUri: string; manualSecret: string } | null>(
    null,
  );
  const [enableCode, setEnableCode] = useState('');
  const [backupCodes, setBackupCodes] = useState<string[] | null>(null);
  const [disablePassword, setDisablePassword] = useState('');
  const [disableCode, setDisableCode] = useState('');
  const [toggling2fa, setToggling2fa] = useState(false);

  const sessionsQuery = useQuery({
    queryKey: ['auth-sessions'],
    queryFn: fetchSessions,
  });

  const historyQuery = useQuery({
    queryKey: ['auth-login-history'],
    queryFn: fetchLoginHistory,
  });

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await updateUserProfile({
        fullName: fullName.trim() || undefined,
        companyName: companyName.trim() || null,
      });
      await refreshUser();
      pushToast({ variant: 'success', title: 'Profile Updated', message: 'Account details saved.' });
    } catch {
      pushToast({ variant: 'error', title: 'Update Failed', message: 'Could not update profile.' });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPassword(true);
    try {
      const res = await changePassword({ currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      await sessionsQuery.refetch();
      pushToast({ variant: 'success', title: 'Password Updated', message: res.message });
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { error?: { message?: string } } } };
      pushToast({
        variant: 'error',
        title: 'Password Change Failed',
        message: apiErr.response?.data?.error?.message || 'Check your current password and policy.',
      });
    } finally {
      setSavingPassword(false);
    }
  };

  const handleStart2fa = async () => {
    setToggling2fa(true);
    try {
      const data = await setupTwoFactor();
      setSetupData(data);
    } catch {
      pushToast({ variant: 'error', title: '2FA Setup Failed', message: 'Unable to initialize 2FA.' });
    } finally {
      setToggling2fa(false);
    }
  };

  const handleEnable2fa = async (e: React.FormEvent) => {
    e.preventDefault();
    setToggling2fa(true);
    try {
      const res = await enableTwoFactor(enableCode.trim());
      setBackupCodes(res.backupCodes);
      setSetupData(null);
      setEnableCode('');
      await refreshUser();
      pushToast({ variant: 'success', title: '2FA Enabled', message: 'Save your recovery codes.' });
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { error?: { message?: string } } } };
      pushToast({
        variant: 'error',
        title: 'Verification Failed',
        message: apiErr.response?.data?.error?.message || 'Invalid 6-digit code.',
      });
    } finally {
      setToggling2fa(false);
    }
  };

  const handleDisable2fa = async (e: React.FormEvent) => {
    e.preventDefault();
    setToggling2fa(true);
    try {
      await disableTwoFactor({ password: disablePassword, code: disableCode.trim() });
      setDisablePassword('');
      setDisableCode('');
      setBackupCodes(null);
      await refreshUser();
      pushToast({ variant: 'info', title: '2FA Disabled', message: 'Two-factor authentication turned off.' });
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { error?: { message?: string } } } };
      pushToast({
        variant: 'error',
        title: 'Disable Failed',
        message: apiErr.response?.data?.error?.message || 'Check password and 2FA code.',
      });
    } finally {
      setToggling2fa(false);
    }
  };

  const handleRevokeSession = async (id: string) => {
    try {
      await revokeSession(id);
      await sessionsQuery.refetch();
      pushToast({ variant: 'info', title: 'Session Revoked', message: 'Target session terminated.' });
    } catch {
      pushToast({ variant: 'error', title: 'Error', message: 'Unable to revoke session.' });
    }
  };

  const handleRevokeOthers = async () => {
    try {
      const res = await revokeOtherSessions();
      await sessionsQuery.refetch();
      pushToast({
        variant: 'info',
        title: 'Sessions Revoked',
        message: `${res.revokedCount} other session(s) terminated.`,
      });
    } catch {
      pushToast({ variant: 'error', title: 'Error', message: 'Unable to revoke sessions.' });
    }
  };

  const sessionColumns: TableColumn<UserSessionDto>[] = [
    {
      key: 'device',
      header: 'Device / Client',
      render: (s) => (
        <div>
          <div className="font-bold">
            {s.deviceLabel || 'Web Client'}{' '}
            {s.isCurrent && <Badge variant="info">CURRENT</Badge>}
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">{s.ipAddress || 'Unknown IP'}</div>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (s) => (
        <Badge variant={s.isActive ? 'success' : 'neutral'}>
          {s.isActive ? 'ACTIVE' : s.isRevoked ? 'REVOKED' : 'EXPIRED'}
        </Badge>
      ),
    },
    {
      key: 'created',
      header: 'Created',
      render: (s) => <span className="text-xs">{new Date(s.createdAt).toLocaleString()}</span>,
    },
    {
      key: 'action',
      header: 'Action',
      align: 'right',
      render: (s) =>
        s.isActive && !s.isCurrent ? (
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Trash2 className="h-3.5 w-3.5" />}
            onClick={() => void handleRevokeSession(s.id)}
          >
            Revoke
          </Button>
        ) : (
          <span className="text-xs text-[var(--text-muted)]">—</span>
        ),
    },
  ];

  const historyColumns: TableColumn<LoginHistoryDto>[] = [
    {
      key: 'result',
      header: 'Outcome',
      render: (h) => (
        <Badge variant={h.success ? 'success' : 'danger'}>
          {h.success ? 'SUCCESS' : h.failureReason || 'FAILED'}
        </Badge>
      ),
    },
    {
      key: 'ip',
      header: 'IP Address',
      render: (h) => <span className="text-xs font-semibold">{h.ipAddress || '—'}</span>,
    },
    {
      key: 'timestamp',
      header: 'Timestamp',
      align: 'right',
      render: (h) => <span className="text-xs">{new Date(h.createdAt).toLocaleString()}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-color)] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--text-primary)]">
            Account Security & Sessions
          </h1>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Manage profile settings, password, TOTP two-factor authentication, active sessions, and
            login history.
          </p>
        </div>
        <Badge variant={user?.twoFactorEnabled ? 'success' : 'warning'}>
          {user?.twoFactorEnabled ? '2FA ENABLED' : '2FA OPTIONAL'}
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card title="Profile Details" subtitle={`Account ID: ${user?.id}`}>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <Input
              label="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
            <Input
              label="Company Name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
            <Button type="submit" variant="primary" size="sm" isLoading={savingProfile}>
              Save Profile
            </Button>
          </form>
        </Card>

        <Card title="Change Password" subtitle="Revokes all other active sessions automatically">
          <form onSubmit={handleChangePassword} className="space-y-4">
            <Input
              type="password"
              label="Current Password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
            />
            <Input
              type="password"
              label="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            <Button
              type="submit"
              variant="navy"
              size="sm"
              isLoading={savingPassword}
              leftIcon={<KeyRound className="h-3.5 w-3.5" />}
            >
              Update Password
            </Button>
          </form>
        </Card>
      </div>

      <Card
        title="Two-Factor Authentication (TOTP)"
        subtitle="Protect sign-ins and sensitive payout operations"
        action={
          <Badge variant={user?.twoFactorEnabled ? 'success' : 'neutral'}>
            {user?.twoFactorEnabled ? 'ACTIVE' : 'DISABLED'}
          </Badge>
        }
      >
        {user?.twoFactorEnabled ? (
          <form onSubmit={handleDisable2fa} className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-end">
            <Input
              type="password"
              label="Confirm Password"
              value={disablePassword}
              onChange={(e) => setDisablePassword(e.target.value)}
              required
            />
            <Input
              label="Current 6-Digit Code"
              value={disableCode}
              onChange={(e) => setDisableCode(e.target.value)}
              required
            />
            <Button type="submit" variant="danger" size="md" isLoading={toggling2fa}>
              Disable 2FA
            </Button>
          </form>
        ) : setupData ? (
          <div className="space-y-4">
            <div className="border border-[var(--border-color)] bg-[var(--bg-subtle)] p-4 text-xs">
              <div className="font-bold text-[var(--text-primary)]">
                Add this secret to your Authenticator App (Google Authenticator / Authy / 1Password):
              </div>
              <div className="mt-2 select-all border border-[var(--border-color)] bg-[var(--bg-surface)] p-2.5 font-extrabold tracking-wider text-[var(--brand-text)]">
                {setupData.manualSecret}
              </div>
              <div className="mt-2 break-all text-[11px] text-[var(--text-muted)]">
                URI: {setupData.otpauthUri}
              </div>
            </div>
            <form onSubmit={handleEnable2fa} className="flex flex-wrap items-end gap-3">
              <div className="w-56">
                <Input
                  label="Verify 6-Digit Code"
                  placeholder="123456"
                  value={enableCode}
                  onChange={(e) => setEnableCode(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" variant="success" isLoading={toggling2fa} leftIcon={<ShieldCheck className="h-4 w-4" />}>
                Activate 2FA
              </Button>
            </form>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-[var(--text-secondary)]">
              Enable RFC 6238 TOTP verification with single-use encrypted recovery backup codes.
            </p>
            <Button
              variant="primary"
              size="sm"
              onClick={() => void handleStart2fa()}
              isLoading={toggling2fa}
              leftIcon={<Smartphone className="h-4 w-4" />}
            >
              Setup Authenticator 2FA
            </Button>
          </div>
        )}

        {backupCodes && (
          <div className="mt-4 border border-[#19B77A] bg-[var(--accent-green-soft)] p-4 text-xs">
            <div className="font-bold text-[#19B77A]">
              Recovery Backup Codes (shown once — store securely):
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {backupCodes.map((code) => (
                <code key={code} className="border border-[#19B77A] bg-[var(--bg-surface)] px-2 py-1 text-center font-bold">
                  {code}
                </code>
              ))}
            </div>
          </div>
        )}
      </Card>

      <Card
        title="Active & Recent Sessions"
        subtitle="Rotating refresh token sessions bound to this account"
        action={
          <Button
            variant="outline"
            size="sm"
            leftIcon={<LogOut className="h-3.5 w-3.5" />}
            onClick={() => void handleRevokeOthers()}
          >
            Revoke Other Sessions
          </Button>
        }
        noPadding
      >
        {sessionsQuery.isLoading ? (
          <div className="p-5">
            <Skeleton className="h-24 w-full" />
          </div>
        ) : (
          <DataTable
            columns={sessionColumns}
            data={sessionsQuery.data ?? []}
            keyExtractor={(s) => s.id}
          />
        )}
      </Card>

      <Card title="Recent Login History" noPadding>
        {historyQuery.isLoading ? (
          <div className="p-5">
            <Skeleton className="h-24 w-full" />
          </div>
        ) : (
          <DataTable
            columns={historyColumns}
            data={historyQuery.data ?? []}
            keyExtractor={(h) => h.id}
          />
        )}
      </Card>
    </div>
  );
}
