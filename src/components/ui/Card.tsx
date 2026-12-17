import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: React.ReactNode;
  subtitle?: string;
  action?: React.ReactNode;
  noPadding?: boolean;
}

export function Card({
  children,
  className = '',
  title,
  subtitle,
  action,
  noPadding = false,
}: CardProps): JSX.Element {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-[var(--border-color)]/80 bg-[var(--bg-surface)] shadow-[0_14px_38px_rgba(5,35,28,0.06)] transition-all duration-200 dark:shadow-[0_14px_38px_rgba(0,0,0,0.28)] ${className}`}
    >
      {(title || action) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-color)]/70 px-6 py-4">
          <div>
            {title && <h3 className="text-base font-bold tracking-tight text-[var(--text-primary)]">{title}</h3>}
            {subtitle && <p className="mt-0.5 text-xs text-[var(--text-muted)]">{subtitle}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className={noPadding ? '' : 'p-6'}>{children}</div>
    </div>
  );
}
