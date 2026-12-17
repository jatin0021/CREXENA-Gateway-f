import React from 'react';

export type BadgeVariant = 'success' | 'info' | 'warning' | 'danger' | 'neutral' | 'sandbox';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const badgeStyles: Record<BadgeVariant, string> = {
  success:
    'border-[#19B77A]/50 bg-[var(--accent-green-soft)] text-[#0E7D54] dark:text-[#22C58B]',
  info:
    'border-[#00674F]/35 bg-[var(--bg-subtle)] text-[var(--brand-text)]',
  warning:
    'border-[#D97706]/40 bg-[var(--warning-bg)] text-[var(--warning-text)]',
  danger:
    'border-[#DC2626]/40 bg-[var(--danger-bg)] text-[var(--danger-text)]',
  neutral:
    'border-[var(--border-color)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]',
  sandbox:
    'border-[#19B77A]/40 bg-[#05231C] text-[#B3DDD0]',
};

export function Badge({ variant = 'neutral', children, className = '' }: BadgeProps): JSX.Element {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider ${badgeStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
