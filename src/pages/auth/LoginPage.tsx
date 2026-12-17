import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Lock, ShieldCheck } from 'lucide-react';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Button, Card, Input } from '../../components/ui';
import { loginAccount, verifyTwoFactorLogin } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

export function LoginPage(): JSX.Element {
  const navigate = useNavigate();
  const location = useLocation();
  const { completeLogin } = useAuth();
  const { pushToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [challengeToken, setChallengeToken] = useState<string | null>(null);
  const [totpCode, setTotpCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectPath = (location.state as { from?: string } | null)?.from;

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!email.trim() || !password) {
      setErrorMsg('Email and password are required.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await loginAccount({ email: email.trim(), password });
      if (res.requiresTwoFactor && res.challengeToken) {
        setChallengeToken(res.challengeToken);
        pushToast({
          variant: 'info',
          title: '2FA Required',
          message: 'Enter your 6-digit authenticator code or backup code.',
        });
        return;
      }

      if (res.accessToken && res.refreshToken && res.user) {
        completeLogin(
          { accessToken: res.accessToken, refreshToken: res.refreshToken },
          res.user,
        );
        pushToast({ variant: 'success', title: 'Signed In', message: `Welcome back, ${res.user.email}` });
        const isAdmin = res.user.roles.some((r) =>
          ['SUPER_ADMIN', 'ADMIN', 'FINANCE', 'SUPPORT'].includes(r),
        );
        navigate(redirectPath || (isAdmin ? '/admin' : '/dashboard'), { replace: true });
      }
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { error?: { message?: string } } } };
      setErrorMsg(apiErr.response?.data?.error?.message || 'Unable to sign in. Check credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTwoFactorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!challengeToken || !totpCode.trim()) {
      setErrorMsg('Enter your 6-digit authenticator or backup code.');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);
    try {
      const res = await verifyTwoFactorLogin({
        challengeToken,
        code: totpCode.trim(),
      });
      completeLogin({ accessToken: res.accessToken, refreshToken: res.refreshToken }, res.user);
      pushToast({ variant: 'success', title: '2FA Verified', message: `Signed in as ${res.user.email}` });
      const isAdmin = res.user.roles.some((r) =>
        ['SUPER_ADMIN', 'ADMIN', 'FINANCE', 'SUPPORT'].includes(r),
      );
      navigate(redirectPath || (isAdmin ? '/admin' : '/dashboard'), { replace: true });
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { error?: { message?: string } } } };
      setErrorMsg(apiErr.response?.data?.error?.message || 'Invalid two-factor code.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Merchant & Operations Sign In"
      subtitle="Authenticate with JWT access tokens, rotating refresh sessions, and optional TOTP two-factor security."
    >
      <Card
        title={challengeToken ? 'Two-Factor Verification' : 'Sign In to CREXENA'}
        subtitle={
          challengeToken
            ? 'Enter the 6-digit code from your authenticator app or a recovery backup code.'
            : 'Enter your registered account credentials.'
        }
      >
        {errorMsg && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-[#DC2626] bg-[var(--danger-bg)] px-3.5 py-2.5 text-xs font-semibold text-[var(--danger-text)]"
          >
            {errorMsg}
          </div>
        )}

        {!challengeToken ? (
          <form onSubmit={handlePasswordLogin} className="space-y-4" noValidate>
            <Input
              name="email"
              type="email"
              label="Email Address"
              placeholder="merchant@crexena.io"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              name="password"
              type="password"
              label="Password"
              placeholder="Enter your password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="flex items-center justify-end text-xs">
              <Link to="/auth/forgot-password" className="font-semibold text-[var(--brand-text)] hover:underline">
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              isLoading={isSubmitting}
              leftIcon={<Lock className="h-4 w-4" />}
            >
              Sign In
            </Button>
          </form>
        ) : (
          <form onSubmit={handleTwoFactorSubmit} className="space-y-4" noValidate>
            <Input
              name="totpCode"
              label="Authenticator / Backup Code"
              placeholder="123456"
              value={totpCode}
              onChange={(e) => setTotpCode(e.target.value)}
              required
            />
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setChallengeToken(null);
                  setTotpCode('');
                  setErrorMsg('');
                }}
              >
                Back
              </Button>
              <Button
                type="submit"
                variant="success"
                className="flex-1"
                isLoading={isSubmitting}
                leftIcon={<ShieldCheck className="h-4 w-4" />}
              >
                Verify 2FA
              </Button>
            </div>
          </form>
        )}

        <div className="mt-5 border-t border-[var(--border-color)] pt-4 text-center text-xs text-[var(--text-secondary)]">
          New to CREXENA?{' '}
          <Link to="/auth/register" className="font-bold text-[var(--brand-text)] hover:underline">
            Create Merchant Account
          </Link>
        </div>
      </Card>
    </AuthLayout>
  );
}
