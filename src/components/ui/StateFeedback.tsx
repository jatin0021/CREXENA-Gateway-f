import { AlertCircle, Inbox } from 'lucide-react';
import { Button } from './Button';

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}): JSX.Element {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-6 py-12 text-center shadow-sm">
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] text-[var(--brand-text)]">
        <Inbox className="h-5 w-5" />
      </div>
      <h4 className="text-sm font-bold text-[var(--text-primary)]">{title}</h4>
      <p className="mt-1 max-w-sm text-xs text-[var(--text-muted)]">{description}</p>
      {actionLabel && onAction && (
        <Button variant="primary" size="sm" onClick={onAction} className="mt-4">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export function ErrorState({
  title = 'Unable to load data',
  description = 'An unexpected error occurred while communicating with the server.',
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}): JSX.Element {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#DC2626]/40 bg-[var(--danger-bg)] px-6 py-10 text-center">
      <AlertCircle className="mb-2 h-6 w-6 text-[var(--danger-text)]" />
      <h4 className="text-sm font-bold text-[var(--danger-text)]">{title}</h4>
      <p className="mt-1 max-w-md text-xs text-[var(--danger-text)]">{description}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} className="mt-4">
          Retry Request
        </Button>
      )}
    </div>
  );
}
