import { useEffect, useState } from 'react';
import { campaign, validRate } from '@/config/campaign';
export function useExchangeRate() {
  const [exchange, setExchange] = useState({ rate: campaign.fallbackUsdToBrlRate, live: false, loading: true });
  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    fetch('https://economia.awesomeapi.com.br/json/last/USD-BRL', { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('Exchange rate unavailable'); return response.json(); })
      .then(data => {
        const raw = Number(data?.USDBRL?.bid);
        setExchange({ rate: validRate(raw), live: Number.isFinite(raw) && raw > 0, loading: false });
      })
      .catch(() => setExchange({ rate: campaign.fallbackUsdToBrlRate, live: false, loading: false }))
      .finally(() => clearTimeout(timeout));
    return () => { clearTimeout(timeout); controller.abort(); };
  }, []);
  return exchange;
}
