export type Currency = 'USD' | 'BRL';
export const campaign = {
  baseCurrency: 'BRL' as Currency,
  totalBuildingGoal: 4000000,
  alreadyPaidAmount: 690000,
  yearEndSprintGoal: 225000,
  crucialYearEndGoal: 225000,
  yearEndCurrency: 'BRL' as Currency,
  videos: { PT: 'https://www.youtube.com/embed/HsdcqlBABCU', EN: 'https://www.youtube.com/embed/HsdcqlBABCU' },
  socials: { facebook: 'https://www.facebook.com/cogicmontecalvario/', instagram: 'https://www.instagram.com/cogicmontecalvario/' },
  sprintRaisedAmount: null as number | null,
  fallbackUsdToBrlRate: 5.69,
  deadline: '2026-12-31T23:59:59-03:00',
  email: 'mountcalvaryintl@gmail.com',
  paymentLinks: { monthly: '', once: '', company: '', whatsapp: 'https://wa.me/5511942274901' },
  paypalLinks: { PT: '', EN: 'https://www.paypal.com/donate/?hosted_button_id=BJ3698FDHT8ZG' },
  pixKey: 'parceirosmontecalvario@gmail.com',
  zelleAddress: 'eneasfrancisco@hotmail.com',
  recurringLinks: { PT: '', EN: 'https://www.paypal.com/donate/?hosted_button_id=BJ3698FDHT8ZG' },
  devotionalGift: { title: 'I Will Lift Mine Eyes', recurringAmountUsd: 40, oneTimeAboveUsd: 100 },
};
export const donationAmounts: Record<Currency, number[]> = { BRL: [50, 100, 250, 500], USD: [50, 100, 250, 500] };
export const suggestedDonationAmount: Record<Currency, number> = { BRL: 250, USD: 100 };
export function recurringLinkForLanguage(language: 'PT' | 'EN') {
  return campaign.recurringLinks[language];
}
export function paypalLinkForLanguage(language: 'PT' | 'EN') {
  return campaign.paypalLinks[language];
}
export function zelleAvailableForLanguage(language: 'PT' | 'EN') {
  return language === 'PT';
}
export function convertAmount(amount: number, from: Currency, to: Currency, rate: number) {
  if (from === to) return amount;
  return from === 'USD' ? amount * rate : amount / rate;
}
export function formatMoney(amount: number, currency: Currency, fractionDigits = 0) {
  return new Intl.NumberFormat(currency === 'BRL' ? 'pt-BR' : 'en-US', { style: 'currency', currency, minimumFractionDigits: fractionDigits, maximumFractionDigits: fractionDigits }).format(amount);
}
export function progressPercent(paid: number, goal: number) {
  return goal > 0 ? Math.min(100, Math.max(0, paid / goal * 100)) : 0;
}
export function daysRemaining(now: Date) {
  return Math.max(0, Math.ceil((new Date(campaign.deadline).getTime() - now.getTime()) / 86400000));
}
export function validRate(value: unknown) {
  const rate = Number(value);
  return Number.isFinite(rate) && rate > 0 ? rate : campaign.fallbackUsdToBrlRate;
}

export function currencyForLanguage(language: 'PT' | 'EN'): Currency {
  return language === 'PT' ? 'BRL' : 'USD';
}
