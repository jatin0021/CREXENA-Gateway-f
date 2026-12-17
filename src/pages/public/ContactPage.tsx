import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { CheckCircle2, Mail, ShieldCheck } from 'lucide-react';
import { submitContactInquiry } from '../../services/api';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { Badge, Button, Card, Input, Textarea } from '../../components/ui';
import { useToast } from '../../contexts/ToastContext';

export function ContactPage(): JSX.Element {
  const { pushToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    id: string;
    status: string;
    createdAt: string;
  } | null>(null);

  const mutation = useMutation({
    mutationFn: submitContactInquiry,
    onSuccess: (data) => {
      setSubmittedRecord(data);
      setFieldErrors({});
      setName('');
      setEmail('');
      setCompany('');
      setSubject('');
      setMessage('');
      pushToast({
        variant: 'success',
        title: 'Inquiry Saved',
        message: `Reference ID: ${data.id}`,
      });
    },
    onError: (err: unknown) => {
      const apiErr = err as {
        response?: { data?: { error?: { message?: string; details?: Record<string, string[]> } } };
      };
      const details = apiErr.response?.data?.error?.details;
      if (details) {
        const mapped: Record<string, string> = {};
        for (const [k, msgs] of Object.entries(details)) {
          if (msgs?.[0]) mapped[k] = msgs[0];
        }
        setFieldErrors(mapped);
      }
      pushToast({
        variant: 'error',
        title: 'Submission Failed',
        message: apiErr.response?.data?.error?.message || 'Please check your input fields.',
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (name.trim().length < 2) errors.name = 'Full name must be at least 2 characters.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Enter a valid email address.';
    if (subject.trim().length < 3) errors.subject = 'Subject must be at least 3 characters.';
    if (message.trim().length < 10) errors.message = 'Message must be at least 10 characters.';

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    mutation.mutate({
      name: name.trim(),
      email: email.trim(),
      company: company.trim() || undefined,
      subject: subject.trim(),
      message: message.trim(),
    });
  };

  return (
    <div>
      <PageSeo
        title="Contact Support & Integration Engineers"
        description="Submit onboarding questions, enterprise pricing inquiries, or technical support requests directly to CREXENA integration engineers."
        path="/contact"
      />
      <PageHeroBanner
        badge="Contact CREXENA"
        title="Speak With Integration & Compliance Engineers"
        description="Submit sandbox onboarding questions, enterprise pricing requests, or custom custody adapter inquiries directly to our PostgreSQL-backed intake queue."
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <Card title="Direct Channels">
              <div className="space-y-3 text-xs text-[var(--text-secondary)]">
                <div className="flex items-start gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#00674F]/10 text-[var(--brand-text)] dark:bg-[#19B77A]/15">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-bold text-[var(--text-primary)]">Merchant Integration</div>
                    <div>integrations@crexena.io</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#19B77A]/15 text-[#19B77A]">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-bold text-[var(--text-primary)]">Security &amp; Compliance</div>
                    <div>security@crexena.io</div>
                  </div>
                </div>
              </div>
            </Card>

            {submittedRecord && (
              <Card
                title="Inquiry Recorded"
                action={<Badge variant="success">{submittedRecord.status}</Badge>}
              >
                <div className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#19B77A]" />
                  <div>
                    <div>Saved to database successfully.</div>
                    <div className="mt-1 font-bold text-[var(--text-primary)]">
                      Reference: {submittedRecord.id}
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>

          <div className="lg:col-span-7">
            <Card title="Send an Inquiry" subtitle="Validated and persisted to PostgreSQL contact_inquiries">
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input
                    name="name"
                    label="Full Name"
                    placeholder="Jordan Patel"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    error={fieldErrors.name}
                    required
                  />
                  <Input
                    name="email"
                    type="email"
                    label="Work Email"
                    placeholder="jordan@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={fieldErrors.email}
                    required
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input
                    name="company"
                    label="Company (Optional)"
                    placeholder="Atlas Commerce Ltd."
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                  <Input
                    name="subject"
                    label="Subject"
                    placeholder="Sandbox API Onboarding"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    error={fieldErrors.subject}
                    required
                  />
                </div>
                <Textarea
                  name="message"
                  label="Project / Integration Details"
                  placeholder="Tell us about your target currencies, payout workflows, and timeline..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  error={fieldErrors.message}
                  required
                />
                <div className="flex justify-end">
                  <Button type="submit" variant="primary" size="lg" isLoading={mutation.isPending}>
                    Submit Inquiry
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
