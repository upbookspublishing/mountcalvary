import { ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { PageHero, SectionHeading, EmptySlot } from '@/components/site/PageParts';
import { churchStory } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';
import building from '@/assets/hero-building.png';

export default function WhoWeAre() {
  const { lang, t } = useLanguage();
  const values = [
    [t('Adorar', 'Worship'), t('Um lugar para encontrar Deus.', 'A place to encounter God.')],
    [t('Capacitar', 'Equip'), t('Um lugar para crescer na fé e na liderança.', 'A place to grow in faith and leadership.')],
    [t('Enviar', 'Send'), t('Um lugar para impactar nossa cidade e as nações.', 'A place to impact our city and the nations.')],
  ];
  return <main>
    <PageHero kicker={t('Quem somos', 'Who we are')} title={t('A história da Mount Calvary.', 'The Mount Calvary story.')} lead={t('Mount Calvary Church of God in Christ — São Paulo, Brasil.', 'Mount Calvary Church of God in Christ — São Paulo, Brazil.')}/>
    <section className="px-5 py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-start lg:gap-16">
        <article>
          <SectionHeading kicker={t('Nossa história', 'Our story')} title={t('Uma casa para a próxima geração.', 'A house for the next generation.')}/>
          <div className="mt-6 space-y-5 text-base leading-8 text-muted-foreground">
            {churchStory[lang].map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <EmptySlot icon={BookOpen} label={t('A história completa da igreja será publicada aqui em breve.', 'The full story of the church will be published here soon.')} className="mt-8 py-10"/>
        </article>
        <img src={building} alt={t('Prédio da Mount Calvary em São Paulo', 'Mount Calvary building in São Paulo')} className="aspect-[4/5] w-full rounded-lg object-cover"/>
      </div>
    </section>
    <section className="bg-accent px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker={t('O que nos move', 'What moves us')} title={t('Adorar. Capacitar. Enviar.', 'Worship. Equip. Send.')}/>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {values.map(([title, text], index) => <div key={title} className="border-t-2 border-primary pt-5"><p className="text-xs text-muted-foreground">0{index + 1}</p><h3 className="mt-3 text-xl">{title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p></div>)}
        </div>
        <Button asChild className="mt-10"><Link to="/our-pastor">{t('Conheça nosso pastor', 'Meet our pastor')}<ArrowRight/></Link></Button>
      </div>
    </section>
  </main>;
}
