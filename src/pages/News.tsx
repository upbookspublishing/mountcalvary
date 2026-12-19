import { Download, Newspaper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageHero, SectionHeading, EmptySlot } from '@/components/site/PageParts';
import { magazine, monthlyNews } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';

export default function News() {
  const { lang, t } = useLanguage();
  return <main>
    <PageHero kicker={t('Notícias • Revista do ministério', 'News • Ministry magazine')} title={t('Baixe a Revista Monte Calvário', 'Download the Monte Calvário Magazine')} lead={t('Nossa história, nossa fé e a visão para o futuro.', 'Our history, our faith and our vision for the future.')}/>
    <section className="px-5 py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[.85fr_1.15fr] md:items-center md:gap-20">
        <div className="mx-auto w-full max-w-sm border border-primary/30 bg-secondary p-3 shadow-xl md:-mt-28"><img src={magazine.cover} alt={t('Capa da Revista Monte Calvário — edição 2025', 'Monte Calvário Magazine cover — 2025 edition')} className="h-auto w-full"/></div>
        <div>
          <SectionHeading kicker={t('Edição 2025 • Revista digital', '2025 edition • Digital magazine')} title={t('Uma história de fé. Uma visão que continua.', 'A story of faith. A vision that continues.')}/>
          <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">{t('A Revista Monte Calvário traz a história da igreja, do Bispo Eneas Francisco, a conquista do prédio e a visão que Deus nos tem dado.', 'The Monte Calvário Magazine shares the story of our church and Bishop Eneas Francisco, the acquisition of our church building, and the vision God has given us.')}</p>
          {magazine.url
            ? <><Button asChild size="lg" className="mt-7 h-auto min-h-12 whitespace-normal py-3 text-left"><a href={magazine.url} target="_blank" rel="noopener noreferrer"><Download className="shrink-0"/>{t('Baixar a Revista Monte Calvário', 'Download the Monte Calvário Magazine')}</a></Button><p className="mt-3 text-sm text-muted-foreground">{t('Abre no Google Drive. Use a opção de download para salvar sua revista.', 'Opens in Google Drive. Use the download option to save your magazine.')}</p></>
            : <p className="mt-7 inline-block rounded-md border border-dashed border-border bg-accent px-4 py-3 text-sm text-muted-foreground">{t('O link da revista estará disponível em breve.', 'The magazine link will be available soon.')}</p>}
        </div>
      </div>
    </section>
    <section className="bg-accent px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker={t('Notícias da comunidade', 'Community news')} title={t('Fé que inspira. Liderança que transforma.', 'Faith that inspires. Leadership that transforms.')}/>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {monthlyNews.map((item, index) => item
            ? <article key={index} className="overflow-hidden rounded-lg border border-border bg-card">{item.image && <img src={item.image} alt={item.title[lang]} loading="lazy" className="aspect-square h-auto w-full object-contain"/>}<div className="p-6 sm:p-8"><p className="text-xs uppercase tracking-widest text-muted-foreground">{item.month[lang]}</p><h3 className="mt-3 text-xl leading-8">{item.title[lang]}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text[lang]}</p></div></article>
            : <EmptySlot key={index} icon={Newspaper} label={`${t('Notícia', 'News')} 0${index + 1} — ${t('em breve', 'coming soon')}`} className="min-h-48 bg-card"/>)}
        </div>
      </div>
    </section>
  </main>;
}
