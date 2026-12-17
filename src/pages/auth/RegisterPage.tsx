import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, UserPlus } from 'lucide-react';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Button, Card, Input } from '../../components/ui';
import { registerAccount } from '../../services/api';
import { useToast } from '../../contexts/ToastContext';

export function RegisterPage(): JSX.Element {
  const { pushToast } = useToast();
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);

  const policyChecks = [
    { label: 'At least 8 characters', ok: password.length >= 8 },
    { label: 'Uppercase letter (A-Z)', ok: /[A-Z]/.test(password) },
    { label: 'Lowercase letter (a-z)', ok: /[a-z]/.test(password) },
    { label: 'Number (0-9)', ok: /[0-9]/.test(password) },
  ];

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (fullName.trim().length < 2) {
      setErrorMsg('Full name must be at least 2 characters.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Enter a valid email address.');
      return;
    }
    if (!policyChecks.every((c) => c.ok)) {
      setErrorMsg('Password does not meet security requirements.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      const data = await registerAccount({
        fullName: fullName.trim(),
        companyName: companyName.trim() || undefined,
        email: email.trim(),
        password,
      });
      setRegisteredEmail(data.email);
      pushToast({
        variant: 'success',
        title: 'Account Created',
        message: 'Your account is active. You can sign in now.',
      });
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { error?: { message?: string } } } };
      setErrorMsg(apiErr.response?.data?.error?.message || 'Registration failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Create a CREXENA Merchant Account"
      subtitle="Provision your SANDBOX ledger accounts, API credentials, and multi-network checkout access."
    >
      <Card
        title={registeredEmail ? 'Account Ready' : 'Merchant Registration'}
        subtitle={
          registeredEmail
            ? `Active SANDBOX account created for ${registeredEmail}`
            : 'All accounts start in isolated SANDBOX mode.'
        }
      >
        {registeredEmail ? (
          <div className="space-y-4">
            <div className="flex items-start gap-3 rounded-xl border border-[#19B77A] bg-[var(--accent-green-soft)] p-4 text-xs">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#19B77A]" />
              <div className="text-[var(--text-primary)]">
                Your merchant account for <strong>{registeredEmail}</strong> is{' '}
                <strong>ACTIVE</strong> in SANDBOX mode. Sign in now to access your workspace.
              </div>
            </div>
            <Link to="/auth/login" className="block">
              <Button variant="primary" size="lg" className="w-full">
                Sign In to Your Account →
              </Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4" noValidate>
            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl border border-[#DC2626] bg-[var(--danger-bg)] px-3.5 py-2.5 text-xs font-semibold text-[var(--danger-text)]"
              >
                {errorMsg}
              </div>
            )}

            <Input
              name="fullName"
              label="Full Name"
              placeholder="Alex Mercer"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <Input
              name="companyName"
              label="Company / Store Name (Optional)"
              placeholder="Nordic Cloud Commerce Ltd."
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
            <Input
              name="email"
              type="email"
              label="Work Email"
              placeholder="alex@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              name="password"
              type="password"
              label="Password"
              placeholder="Minimum 8 chars, upper, lower, digit"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3 text-[11px]">
              {policyChecks.map((rule) => (
                <div
                  key={rule.label}
                  className={`flex items-center gap-1.5 ${
                    rule.ok ? 'font-semibold text-[#19B77A]' : 'text-[var(--text-muted)]'
                  }`}
                >
                  <CheckCircle2 className="h-3 w-3 shrink-0" />
                  <span>{rule.label}</span>
                </div>
              ))}
            </div>

            <Input
              name="confirmPassword"
              type="password"
              label="Confirm Password"
              placeholder="Re-enter password"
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
              leftIcon={<UserPlus className="h-4 w-4" />}
            >
              Create Account
            </Button>

            <div className="border-t border-[var(--border-color)] pt-4 text-center text-xs text-[var(--text-secondary)]">
              Already registered?{' '}
              <Link to="/auth/login" className="font-bold text-[var(--brand-text)] hover:underline">
                Sign In
              </Link>
            </div>
          </form>
        )}
      </Card>
    </AuthLayout>
  );
}
