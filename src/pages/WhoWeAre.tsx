import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { PageHero, SectionHeading } from '@/components/site/PageParts';
import { churchStory, churchStoryHeading, churchStoryClosing, churchStoryPhotos } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';

export default function WhoWeAre() {
  const { lang, t } = useLanguage();
  const values = [
    [t('Adorar', 'Worship'), t('Um lugar para encontrar Deus.', 'A place to encounter God.')],
    [t('Capacitar', 'Equip'), t('Um lugar para crescer na fé e na liderança.', 'A place to grow in faith and leadership.')],
    [t('Enviar', 'Send'), t('Um lugar para impactar nossa cidade e as nações.', 'A place to impact our city and the nations.')],
  ];
  return <main>
    <PageHero kicker={t('Nossa história', 'Our history')} title={churchStoryHeading[lang]} lead={t('Igreja de Deus em Cristo Monte Calvário — São Paulo, Brasil.', 'Mount Calvary Church of God in Christ — São Paulo, Brazil.')}/>
    <section className="px-5 py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-start lg:gap-16">
        <article>
          <SectionHeading kicker={t('Nossa história', 'Our story')} title={t('Uma casa para a próxima geração.', 'A house for the next generation.')}/>
          <div className="mt-6 space-y-5 text-base leading-8 text-muted-foreground">
            {churchStory[lang].map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <p className="mt-8 border-l-2 border-primary pl-5 font-display text-lg leading-8 text-foreground">{churchStoryClosing[lang]}</p>
        </article>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
          {churchStoryPhotos.map((photo, index) => <figure key={photo.src}>
            <img src={photo.src} alt={photo.caption[lang]} loading={index === 0 ? 'eager' : 'lazy'} className="h-auto w-full rounded-lg"/>
            <figcaption className="mt-3 text-sm text-muted-foreground">{photo.caption[lang]}</figcaption>
          </figure>)}
        </div>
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
