import React, { useId } from 'react';

interface SelectOption {
  label: string;
  value: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: SelectOption[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, error, options, id, className = '', ...rest },
  ref,
) {
  const generatedId = useId();
  const selectId = id || rest.name || generatedId;
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={selectId} className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          {label}
        </label>
      )}
      <select
        ref={ref}
        id={selectId}
        className={`h-10 w-full rounded-xl border bg-[var(--bg-surface)] px-3.5 text-sm text-[var(--text-primary)] transition-colors focus:border-[#00674F] focus:outline-none focus:ring-2 focus:ring-[#00674F]/15 ${
          error ? 'border-[#DC2626]' : 'border-[var(--border-color)]'
        } ${className}`}
        {...rest}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <span className="text-xs font-medium text-[#DC2626]">{error}</span>}
    </div>
  );
});
