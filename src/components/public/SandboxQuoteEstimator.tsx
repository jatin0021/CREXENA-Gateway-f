import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, RefreshCw, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchPublicCurrencies, PublicCurrency } from '../../services/api';
import { Badge, Button, Card, Input, Select, Skeleton, ErrorState } from '../ui';

export function SandboxQuoteEstimator(): JSX.Element {
  const [fiatAmount, setFiatAmount] = useState('250.00');
  const [selectedAsset, setSelectedAsset] = useState('USDT_TRC20');

  const currenciesQuery = useQuery({
    queryKey: ['public-currencies-estimator'],
    queryFn: () => fetchPublicCurrencies(),
  });

  const currencies = currenciesQuery.data ?? [];

  useEffect(() => {
    if (currencies.length > 0 && !currencies.some((c) => c.assetCode === selectedAsset)) {
      setSelectedAsset(currencies[0].assetCode);
    }
  }, [currencies, selectedAsset]);

  const activeCurrency: PublicCurrency | undefined = currencies.find(
    (c) => c.assetCode === selectedAsset,
  );

  const numericFiat = Math.max(0, Number.parseFloat(fiatAmount) || 0);
  const rateUsd = activeCurrency?.rateUsd ? Number.parseFloat(activeCurrency.rateUsd) : 0;
  const feePercent = activeCurrency
    ? Number.parseFloat(activeCurrency.platformFeePercent)
    : 0.5;
  const cryptoGross = rateUsd > 0 ? numericFiat / rateUsd : 0;
  const feeInFiat = (numericFiat * feePercent) / 100;
  const minPayment = activeCurrency ? Number.parseFloat(activeCurrency.minPaymentAmount) : 0;
  const maxPayment = activeCurrency ? Number.parseFloat(activeCurrency.maxPaymentAmount) : 0;
  const belowMin = activeCurrency ? cryptoGross > 0 && cryptoGross < minPayment : false;
  const aboveMax = activeCurrency ? cryptoGross > maxPayment : false;

  return (
    <Card
      title="Live Sandbox Quote Estimator"
      subtitle="Rates, network confirmations, and min/max rules read live from PostgreSQL"
      action={<Badge variant="sandbox">SANDBOX FEED</Badge>}
    >
      {currenciesQuery.isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      ) : currenciesQuery.isError ? (
        <ErrorState
          title="Unable to load live currency rates"
          description="Verify the CREXENA backend API is reachable."
          onRetry={() => void currenciesQuery.refetch()}
        />
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Invoice Amount (USD)"
              type="number"
              min="1"
              step="0.01"
              value={fiatAmount}
              onChange={(e) => setFiatAmount(e.target.value)}
            />
            <Select
              label="Settlement Asset & Network"
              value={selectedAsset}
              onChange={(e) => setSelectedAsset(e.target.value)}
              options={currencies.map((c) => ({
                label: `${c.name} (${c.assetCode}) — ${c.network.name}`,
                value: c.assetCode,
              }))}
            />
          </div>

          {activeCurrency && (
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  Estimated Customer Pay Amount
                </span>
                <span className="text-2xl font-extrabold text-[#19B77A]">
                  {cryptoGross.toFixed(Math.min(activeCurrency.decimals, 8))} {activeCurrency.symbol}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--border-color)] pt-4 text-xs sm:grid-cols-4">
                <div className="rounded-xl bg-[var(--bg-surface)] p-2.5">
                  <div className="text-[var(--text-muted)]">Network</div>
                  <div className="mt-0.5 font-bold text-[var(--text-primary)]">
                    {activeCurrency.network.code}
                  </div>
                </div>
                <div className="rounded-xl bg-[var(--bg-surface)] p-2.5">
                  <div className="text-[var(--text-muted)]">Rate (USD)</div>
                  <div className="mt-0.5 font-bold text-[var(--text-primary)]">
                    ${rateUsd.toLocaleString('en-US', { maximumFractionDigits: 4 })}
                  </div>
                </div>
                <div className="rounded-xl bg-[var(--bg-surface)] p-2.5">
                  <div className="text-[var(--text-muted)]">Fee ({feePercent}%)</div>
                  <div className="mt-0.5 font-bold text-[var(--text-primary)]">
                    ${feeInFiat.toFixed(2)}
                  </div>
                </div>
                <div className="rounded-xl bg-[var(--bg-surface)] p-2.5">
                  <div className="text-[var(--text-muted)]">Confirmations</div>
                  <div className="mt-0.5 font-bold text-[var(--text-primary)]">
                    {activeCurrency.network.requiredConfirmations} blocks
                  </div>
                </div>
              </div>

              {(belowMin || aboveMax) && (
                <div className="mt-3 rounded-xl border border-[#DC2626]/40 bg-[var(--danger-bg)] px-3 py-2 text-xs font-medium text-[var(--danger-text)]">
                  {belowMin
                    ? `Amount is below minimum (${activeCurrency.minPaymentAmount} ${activeCurrency.symbol}).`
                    : `Amount exceeds maximum (${activeCurrency.maxPaymentAmount} ${activeCurrency.symbol}).`}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <ShieldCheck className="h-4 w-4 text-[#19B77A]" />
              Network-isolated asset verification ({activeCurrency?.assetCode})
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
                onClick={() => void currenciesQuery.refetch()}
              >
                Refresh Rate
              </Button>
              <Link to="/crypto-api">
                <Button variant="primary" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                  Integrate API
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
