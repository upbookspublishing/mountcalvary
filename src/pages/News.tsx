import { ArrowRight, Newspaper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageHero, SectionHeading, EmptySlot } from '@/components/site/PageParts';
import { magazine, monthlyNews } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';
import magazineCover from '@/assets/magazine-cover.jpeg';

export default function News() {
  const { lang, t } = useLanguage();
  return <main>
    <PageHero kicker={t('Notícias e revista', 'News & magazine')} title={t('O que está acontecendo na Mount Calvary.', 'What is happening at Mount Calvary.')} lead={t('A revista do ministério e as notícias de cada mês.', 'The ministry magazine and each month’s news.')}/>
    <section className="px-5 py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[.7fr_1.3fr] md:items-center md:gap-16">
        <img src={magazineCover} alt={t('Capa da Legacy Ministry Magazine', 'Legacy Ministry Magazine cover')} loading="lazy" className="mx-auto aspect-[3/4] w-full max-w-xs rounded-lg border border-border object-cover shadow-xl"/>
        <div>
          <SectionHeading kicker={t('Revista do ministério', 'Ministry magazine')} title={magazine.title}/>
          <p className="mt-5 max-w-xl leading-7 text-muted-foreground">{t('Histórias de fé, ensino bíblico e a visão da Mount Calvary para o futuro.', 'Stories of faith, biblical teaching and Mount Calvary’s vision for the future.')}</p>
          {magazine.url
            ? <Button asChild size="lg" className="mt-7"><a href={magazine.url} target="_blank" rel="noopener noreferrer">{t('Ler a revista', 'Read the magazine')}<ArrowRight/></a></Button>
            : <p className="mt-7 inline-block rounded-md border border-dashed border-border bg-accent px-4 py-3 text-sm text-muted-foreground">{t('O link da revista estará disponível em breve.', 'The magazine link will be available soon.')}</p>}
        </div>
      </div>
    </section>
    <section className="bg-accent px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker={t('Notícias do mês', 'Monthly news')} title={t('Acompanhe mês a mês.', 'Follow along month by month.')}/>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {monthlyNews.map((item, index) => item
            ? <article key={index} className="rounded-lg border border-border bg-card p-6 sm:p-8"><p className="text-xs uppercase text-muted-foreground">{item.month[lang]}</p><h3 className="mt-3 text-xl leading-8">{item.title[lang]}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text[lang]}</p></article>
            : <EmptySlot key={index} icon={Newspaper} label={`${t('Notícia', 'News')} 0${index + 1} — ${t('em breve', 'coming soon')}`} className="min-h-48 bg-card"/>)}
        </div>
      </div>
    </section>
  </main>;
}
