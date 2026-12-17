import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '../ui';

interface PageHeroBannerProps {
  badge?: string;
  title: string;
  description: string;
  primaryCtaLabel?: string;
  primaryCtaTo?: string;
  secondaryCtaLabel?: string;
  secondaryCtaTo?: string;
  visual?: React.ReactNode;
}

export function PageHeroBanner({
  title,
  description,
  primaryCtaLabel,
  primaryCtaTo,
  secondaryCtaLabel,
  secondaryCtaTo,
  visual,
}: PageHeroBannerProps): JSX.Element {
  return (
    <section
      className="relative overflow-hidden border-b border-[var(--border-color)]/60 px-4 pt-32 pb-16 sm:px-6 lg:px-8 lg:pt-36 lg:pb-20"
      style={{ background: 'var(--bg-hero-gradient)' }}
    >
      {/* Subtle architectural emerald ambient glow & grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#19B77A]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#00674F]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className={visual ? 'lg:col-span-7' : 'lg:col-span-8'}>
            <h1 className="max-w-3xl text-3xl font-extrabold leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              {description}
            </p>

            {(primaryCtaLabel || secondaryCtaLabel) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {primaryCtaLabel && primaryCtaTo && (
                  <Link to={primaryCtaTo}>
                    <Button variant="primary" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                      {primaryCtaLabel}
                    </Button>
                  </Link>
                )}
                {secondaryCtaLabel && secondaryCtaTo && (
                  <Link to={secondaryCtaTo}>
                    <Button variant="navy" size="lg">
                      {secondaryCtaLabel}
                    </Button>
                  </Link>
                )}
              </div>
            )}
          </div>

          {visual ? (
            <div className="lg:col-span-5">{visual}</div>
          ) : (
            <div className="hidden lg:col-span-4 lg:block">
              <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-gradient-to-br from-[#008C6C] via-[#00674F] to-[#05231C] p-6 text-white shadow-[0_24px_56px_rgba(5,35,28,0.22)] dark:border-[#144D3E]">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#DDF5E9]">
                    CREXENA CORE
                  </span>
                  <ShieldCheck className="h-5 w-5 text-[#19B77A]" />
                </div>
                <div className="mt-6 space-y-3">
                  <div className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-sm">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#B3DDD0]">
                      Accounting Engine
                    </div>
                    <div className="mt-1 text-sm font-extrabold">
                      Double-Entry PostgreSQL Ledger
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-2xl border border-white/15 bg-black/20 p-3">
                      <div className="text-[10px] uppercase tracking-wider text-[#B3DDD0]">
                        Settlement Fee
                      </div>
                      <div className="mt-0.5 text-lg font-extrabold text-[#19B77A]">0.50%</div>
                    </div>
                    <div className="rounded-2xl border border-white/15 bg-black/20 p-3">
                      <div className="text-[10px] uppercase tracking-wider text-[#B3DDD0]">
                        Sandbox Mode
                      </div>
                      <div className="mt-0.5 text-lg font-extrabold">Active</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
