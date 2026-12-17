export function PaynodeLogo({ inverse = false }: { inverse?: boolean }): JSX.Element {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="28" height="28" rx="6" fill="#00674F" />
        <rect x="6" y="6" width="8" height="8" rx="1.5" fill="#FFFFFF" />
        <rect x="14" y="14" width="8" height="8" rx="1.5" fill="#19B77A" />
      </svg>
      <span
        className={`text-base font-extrabold tracking-[0.16em] ${
          inverse ? 'text-white' : 'text-[var(--text-primary)]'
        }`}
      >
        CREXENA
      </span>
    </div>
  );
}

export const CrexenaLogo = PaynodeLogo;
