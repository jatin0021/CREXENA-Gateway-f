import React, { useId } from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, error, id, className = '', ...rest },
  ref,
) {
  const generatedId = useId();
  const fieldId = id || rest.name || generatedId;
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={fieldId} className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={fieldId}
        className={`min-h-[108px] w-full rounded-xl border bg-[var(--bg-surface)] p-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[#00674F] focus:outline-none focus:ring-2 focus:ring-[#00674F]/15 ${
          error ? 'border-[#DC2626]' : 'border-[var(--border-color)]'
        } ${className}`}
        {...rest}
      />
      {error && <span className="text-xs font-medium text-[#DC2626]">{error}</span>}
    </div>
  );
});
