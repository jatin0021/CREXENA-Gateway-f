import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Lock } from 'lucide-react';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Button, Card, Input } from '../../components/ui';
import { resetPassword } from '../../services/api';

export function ResetPasswordPage(): JSX.Element {
  const [searchParams] = useSearchParams();
  const [token, setToken] = useState(searchParams.get('token') || '');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [doneMsg, setDoneMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!token.trim()) {
      setErrorMsg('Reset token is required.');
      return;
    }
    if (
      newPassword.length < 8 ||
      !/[A-Z]/.test(newPassword) ||
      !/[a-z]/.test(newPassword) ||
      !/[0-9]/.test(newPassword)
    ) {
      setErrorMsg('Password must be 8+ characters with uppercase, lowercase, and a number.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await resetPassword({ token: token.trim(), newPassword });
      setDoneMsg(res.message);
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { error?: { message?: string } } } };
      setErrorMsg(apiErr.response?.data?.error?.message || 'Password reset failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Set New Password"
      subtitle="Completing a password reset immediately revokes all existing active sessions."
    >
      <Card title="Reset Password">
        {doneMsg ? (
          <div className="space-y-4">
            <div className="flex items-start gap-3 border border-[#19B77A] bg-[var(--accent-green-soft)] p-4 text-xs text-[var(--text-primary)]">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#19B77A]" />
              <span>{doneMsg}</span>
            </div>
            <Link to="/auth/login" className="block">
              <Button variant="primary" size="lg" className="w-full">
                Sign In With New Password
              </Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {errorMsg && (
              <div
                role="alert"
                className="border border-[#DC2626] bg-[var(--danger-bg)] px-3 py-2 text-xs font-semibold text-[var(--danger-text)]"
              >
                {errorMsg}
              </div>
            )}
            <Input
              name="token"
              label="Reset Token"
              placeholder="Paste password reset token"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              required
            />
            <Input
              name="newPassword"
              type="password"
              label="New Password"
              placeholder="Minimum 8 chars, upper, lower, digit"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            <Input
              name="confirmPassword"
              type="password"
              label="Confirm New Password"
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              isLoading={isSubmitting}
              leftIcon={<Lock className="h-4 w-4" />}
            >
              Reset Password
            </Button>
          </form>
        )}
      </Card>
    </AuthLayout>
  );
}
