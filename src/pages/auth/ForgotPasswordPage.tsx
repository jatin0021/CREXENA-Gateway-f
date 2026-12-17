import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, KeyRound } from 'lucide-react';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Button, Card, Input } from '../../components/ui';
import { forgotPassword } from '../../services/api';

export function ForgotPasswordPage(): JSX.Element {
  const [email, setEmail] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await forgotPassword(email.trim());
      setSubmittedMsg(res.message);
    } catch {
      setErrorMsg('Unable to process password reset request right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Password Recovery"
      subtitle="Request a time-limited cryptographic reset token. Requests never disclose whether an email is registered."
    >
      <Card title="Forgot Password">
        {submittedMsg ? (
          <div className="space-y-4">
            <div className="flex items-start gap-3 border border-[#19B77A] bg-[var(--accent-green-soft)] p-4 text-xs text-[var(--text-primary)]">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#19B77A]" />
              <span>{submittedMsg}</span>
            </div>
            <Link to="/auth/reset-password" className="block">
              <Button variant="primary" className="w-full">
                Enter Reset Token
              </Button>
            </Link>
            <div className="text-center text-xs">
              <Link to="/auth/login" className="font-bold text-[var(--brand-text)] hover:underline">
                Back to Sign In
              </Link>
            </div>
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
              name="email"
              type="email"
              label="Registered Email Address"
              placeholder="merchant@crexena.io"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              isLoading={isSubmitting}
              leftIcon={<KeyRound className="h-4 w-4" />}
            >
              Send Reset Link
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
