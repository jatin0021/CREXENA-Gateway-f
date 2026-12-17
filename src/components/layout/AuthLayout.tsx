import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { PaynodeLogo } from './PaynodeLogo';
import { ThemeToggle } from '../ui';

export function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}): JSX.Element {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] lg:flex-row">
      {/* Left Deep Forest Brand Panel */}
      <aside className="relative flex flex-col justify-between overflow-hidden border-b border-[#144D3E] bg-gradient-to-br from-[#05231C] via-[#072F25] to-[#041B15] p-6 text-white lg:w-[440px] lg:shrink-0 lg:border-b-0 lg:border-r lg:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#19B77A]/15 blur-3xl"
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <Link to="/">
              <PaynodeLogo inverse />
            </Link>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#94DFC2]">
              SANDBOX
            </span>
          </div>

          <h1 className="mt-10 text-2xl font-extrabold uppercase leading-tight tracking-tight sm:text-3xl">
            {title}
          </h1>
          <p className="mt-3 text-xs leading-relaxed text-[#B3DDD0]">{subtitle}</p>
        </div>

        <div className="relative z-10 mt-8 space-y-4 border-t border-[#144D3E] pt-6 text-xs text-[#B3DDD0]">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#19B77A]" />
            <span>
              Protected with bcrypt password hashing, rotating SHA-256 refresh sessions, TOTP
              two-factor authentication, and backend RBAC enforcement.
            </span>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 font-bold text-white transition-colors hover:border-[#19B77A] hover:text-[#19B77A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Public Website
          </Link>
        </div>
      </aside>

      {/* Right Auth Form Panel */}
      <main className="flex flex-1 flex-col">
        <div className="flex items-center justify-end border-b border-[var(--border-color)]/70 bg-[var(--bg-surface)] px-6 py-3">
          <ThemeToggle />
        </div>
        <div className="flex flex-1 items-center justify-center p-4 sm:p-8">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </main>
    </div>
  );
}
