import React from 'react';
import { Loader2 } from 'lucide-react';

export type ButtonVariant = 'primary' | 'navy' | 'outline' | 'ghost' | 'success' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#00674F] text-white border border-[#00674F] shadow-[0_8px_20px_rgba(0,103,79,0.22)] hover:bg-[#00523E] hover:border-[#00523E] hover:-translate-y-0.5',
  navy:
    'bg-[#09362B] text-white border border-[#09362B] shadow-[0_8px_20px_rgba(5,35,28,0.18)] hover:bg-[#05231C] hover:border-[#05231C] hover:-translate-y-0.5',
  outline:
    'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-color)] hover:border-[#00674F] hover:text-[var(--brand-text)] hover:bg-[var(--bg-subtle)]',
  ghost:
    'bg-transparent text-[var(--text-secondary)] border border-transparent hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]',
  success:
    'bg-[#19B77A] text-white border border-[#19B77A] shadow-[0_8px_20px_rgba(25,183,122,0.22)] hover:bg-[#149A66] hover:border-[#149A66]',
  danger:
    'bg-[#DC2626] text-white border border-[#DC2626] hover:bg-[#B91C1C] hover:border-[#B91C1C]',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-xs font-semibold rounded-xl',
  md: 'h-10 px-4.5 text-sm font-semibold rounded-xl',
  lg: 'h-12 px-6 text-sm font-bold tracking-wide rounded-full',
};

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  disabled,
  className = '',
  children,
  ...rest
}: ButtonProps): JSX.Element {
  return (
    <button
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center gap-2 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#00674F]/30 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...rest}
    >
      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : leftIcon}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </button>
  );
}
