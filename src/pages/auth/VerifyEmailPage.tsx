import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, MailCheck } from 'lucide-react';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Button, Card, Input } from '../../components/ui';
import { verifyEmailToken } from '../../services/api';

export function VerifyEmailPage(): JSX.Element {
  const [searchParams] = useSearchParams();
  const queryToken = searchParams.get('token') || '';
  const [token, setToken] = useState(queryToken);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const submitToken = async (candidate: string) => {
    if (!candidate.trim()) return;
    setStatus('loading');
    setMessage('');
    try {
      const res = await verifyEmailToken(candidate.trim());
      setStatus('success');
      setMessage(res.message);
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { error?: { message?: string } } } };
      setStatus('error');
      setMessage(apiErr.response?.data?.error?.message || 'Verification failed.');
    }
  };

  useEffect(() => {
    if (queryToken) {
      void submitToken(queryToken);
    }
  }, [queryToken]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submitToken(token);
  };

  return (
    <AuthLayout
      title="Email Verification"
      subtitle="Activate your CREXENA account by verifying the cryptographic token sent to your email."
    >
      <Card title="Verify Email Address">
        {status === 'success' ? (
          <div className="space-y-4">
            <div className="flex items-start gap-3 border border-[#19B77A] bg-[var(--accent-green-soft)] p-4 text-xs text-[var(--text-primary)]">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#19B77A]" />
              <span>{message}</span>
            </div>
            <Link to="/auth/login" className="block">
              <Button variant="primary" size="lg" className="w-full">
                Continue to Sign In
              </Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {status === 'error' && (
              <div
                role="alert"
                className="border border-[#DC2626] bg-[var(--danger-bg)] px-3 py-2 text-xs font-semibold text-[var(--danger-text)]"
              >
                {message}
              </div>
            )}

            <Input
              name="token"
              label="Verification Token"
              placeholder="Paste token from verification link"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              required
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              isLoading={status === 'loading'}
              leftIcon={<MailCheck className="h-4 w-4" />}
            >
              Verify Account
            </Button>

            <div className="text-center text-xs">
              <Link to="/auth/login" className="font-bold text-[var(--brand-text)] hover:underline">
                Back to Sign In
              </Link>
            </div>
          </form>
        )}
      </Card>
    </AuthLayout>
  );
}
