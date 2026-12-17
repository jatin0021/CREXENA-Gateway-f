const svglCryptoPaths: Record<string, string> = {
  BTC: '/icons/svgl/btc.svg',
  ETH: '/icons/svgl/eth.svg',
  USDT: '/icons/svgl/tether.svg',
  USDC: '/icons/svgl/usdc.svg',
  TRX: '/icons/svgl/tron.svg',
  SOL: '/icons/svgl/sol.svg',
  MATIC: '/icons/svgl/matic.svg',
  POL: '/icons/svgl/matic.svg',
  LTC: '/icons/svgl/litecoin.svg',
  XRP: '/icons/svgl/xrp.svg',
  DOGE: '/icons/svgl/doge.svg',
};

export function CryptoLogo({
  symbol,
  name,
  size = 32,
  className = '',
}: {
  symbol: string;
  name?: string;
  size?: number;
  className?: string;
}): JSX.Element {
  const key = symbol.toUpperCase();
  const src = svglCryptoPaths[key];

  if (src) {
    return (
      <img
        src={src}
        alt={name ? `${name} (${symbol}) logo` : `${symbol} logo`}
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className={`shrink-0 object-contain ${className}`}
      />
    );
  }

  return (
    <span
      aria-label={`${symbol} currency emblem`}
      style={{ width: size, height: size }}
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#00674F] text-[10px] font-extrabold text-white ${className}`}
    >
      {symbol.slice(0, 4)}
    </span>
  );
}
