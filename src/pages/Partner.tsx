import DonationBox from '@/components/year-end/DonationBox';
import { PageHero } from '@/components/site/PageParts';
import { useExchangeRate } from '@/hooks/useExchangeRate';
import { useLanguage } from '@/hooks/useLanguage';
import { Money } from '@/components/year-end/Money';
import { campaign, currencyForLanguage, formatMoney } from '@/config/campaign';

export default function Partner() {
  const { lang, t } = useLanguage();
  const { rate, live, loading } = useExchangeRate();
  return <main>
    <PageHero kicker={t('Seja um parceiro', 'Become a partner')} title={t('Como contribuir com a Mount Calvary.', 'How to give to Mount Calvary.')} lead={t('Veja abaixo as formas oficiais de contribuir e fale com nossa equipe de parcerias.', 'See the official ways to give below and get in touch with our partnerships team.')}/>
    <section aria-labelledby="partner-goal-title" className="bg-background px-5 py-10 md:py-14">
      <div className="mx-auto max-w-6xl">
        <article className="rounded-lg border border-primary/40 bg-secondary p-6 text-secondary-foreground sm:p-8">
          <h2 id="partner-goal-title" className="text-lg">{t('A reta final de 2026', 'The final stretch of 2026')}</h2>
          <p className="mb-2 mt-5 text-sm opacity-80">{t('Meta 31 de Dezembro 2026', 'December 31, 2026 Goal')}</p>
          <Money amount={campaign.yearEndSprintGoal} baseCurrency={campaign.yearEndCurrency} currency={currencyForLanguage(lang)} rate={rate}/>
          <p role="status" className="mt-5 text-xs opacity-80">{loading ? t('Consultando cotação…', 'Checking exchange rate…') : live ? t('Cotação comercial atual', 'Current commercial exchange rate') : t('Cotação de referência (consulta indisponível)', 'Reference exchange rate (live rate unavailable)')} · 1 USD ≈ {formatMoney(rate, 'BRL', 2)}</p>
        </article>
      </div>
    </section>
    <DonationBox lang={lang} rate={rate}/>
  </main>;
}
