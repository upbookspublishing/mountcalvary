import DonationBox from '@/components/year-end/DonationBox';
import { PageHero } from '@/components/site/PageParts';
import { useExchangeRate } from '@/hooks/useExchangeRate';
import { useLanguage } from '@/hooks/useLanguage';

export default function Partner() {
  const { lang, t } = useLanguage();
  const { rate } = useExchangeRate();
  return <main>
    <PageHero kicker={t('Seja um parceiro', 'Become a partner')} title={t('Como contribuir com a Mount Calvary.', 'How to give to Mount Calvary.')} lead={t('Veja abaixo as formas oficiais de contribuir e fale com nossa equipe de parcerias.', 'See the official ways to give below and get in touch with our partnerships team.')}/>
    <DonationBox lang={lang} rate={rate}/>
  </main>;
}
