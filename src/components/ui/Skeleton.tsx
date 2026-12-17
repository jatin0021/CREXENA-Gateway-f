export function Skeleton({ className = 'h-4 w-full' }: { className?: string }): JSX.Element {
  return <div className={`animate-pulse rounded-xl bg-[var(--border-color)] ${className}`} />;
}
