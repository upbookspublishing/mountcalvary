import { campaign, convertAmount, Currency, formatMoney } from '@/config/campaign';
export type Language = 'PT' | 'EN';
export function Money({ amount, currency, rate, compact = false, baseCurrency = campaign.baseCurrency }: { amount: number; currency: Currency; rate: number; compact?: boolean; baseCurrency?: Currency }) {
  const other: Currency = currency === 'USD' ? 'BRL' : 'USD';
  return <span className="inline-flex min-w-0 flex-col gap-1"><span className={compact ? 'font-semibold text-base tabular-nums' : 'font-semibold text-2xl tabular-nums sm:text-3xl'}>{formatMoney(convertAmount(amount, baseCurrency, currency, rate), currency, currency === 'BRL' ? 2 : 0)}</span><span className="text-sm font-normal opacity-80">≈ {formatMoney(convertAmount(amount, baseCurrency, other, rate), other, other === 'BRL' ? 2 : 0)}</span></span>;
}
