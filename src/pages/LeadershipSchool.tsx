import { Mountain, GraduationCap } from 'lucide-react';
import { PageHero, SectionHeading } from '@/components/site/PageParts';
import { leadershipSchool } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';

export default function LeadershipSchool() {
  const { lang, t } = useLanguage();
  const description = leadershipSchool.description[lang];
  const featuredPhoto = leadershipSchool.photos[8];
  return <main>
    <PageHero kicker={t('Formação • Propósito • Serviço', 'Formation • Purpose • Service')} title={leadershipSchool.name[lang]} lead={leadershipSchool.tagline[lang]}/>
    <section className="px-5 py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <SectionHeading kicker={t('Nossa escola', 'Our school')} title={t('Liderar é servir a um propósito.', 'Leadership means serving a purpose.')}/>
          <div className="mt-6 space-y-5 text-base leading-8 text-muted-foreground">
            {description.intro.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        <figure className="overflow-hidden rounded-lg border border-border bg-accent p-3">
          <img src={featuredPhoto.src} alt={featuredPhoto.caption[lang]} className="aspect-[3/2] w-full rounded object-contain"/>
          <figcaption className="px-2 py-3 text-sm text-muted-foreground">{featuredPhoto.caption[lang]}</figcaption>
        </figure>
      </div>
    </section>
    <section className="bg-accent px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker={t('Nossa jornada • MC 3:13', 'Our journey • MC 3:13')} title={t('Os 12 montes da liderança.', 'The 12 mountains of leadership.')}/>
        <div className="mt-8 rounded-lg bg-secondary p-6 text-secondary-foreground md:p-8">
          <GraduationCap className="h-8 w-8 text-primary" aria-hidden="true"/>
          <h3 className="mt-4 text-xl">{description.introductoryLesson.title}</h3>
          <p className="mt-3 max-w-4xl text-base leading-7 text-secondary-foreground/85">{description.introductoryLesson.text}</p>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {description.methodology.map((step, index) => <article key={step.title} className="rounded-lg border border-border border-t-2 border-t-primary bg-card p-6">
            <div className="flex items-center justify-between text-primary"><span className="text-sm font-semibold">{String(index + 1).padStart(2, '0')}</span><Mountain className="h-6 w-6" aria-hidden="true"/></div>
            <h3 className="mt-4 text-lg leading-7">{step.title}</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{step.text}</p>
          </article>)}
        </div>
      </div>
    </section>
    <section className="px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl space-y-12">
        {description.sections.map((section, index) => <article key={section.title} className="grid gap-6 border-b border-border pb-12 last:border-0 last:pb-0 lg:grid-cols-[1fr_2fr]">
          <div><p className="campaign-kicker">{String(index + 1).padStart(2, '0')}</p><h2 className="mt-3 text-2xl leading-9">{section.title}</h2></div>
          <div className="space-y-5 text-base leading-8 text-muted-foreground">
            {section.content.map((block, blockIndex) => 'bullets' in block
              ? <ul key={blockIndex} className="list-disc space-y-2 pl-5 marker:text-primary">{block.bullets.map(item => <li key={item}>{item}</li>)}</ul>
              : <p key={blockIndex}>{block.text}</p>)}
          </div>
        </article>)}
      </div>
    </section>
    <section className="bg-accent px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker={t('A escola em imagens', 'The school in pictures')} title={t('Aprendizado, comunhão e transformação.', 'Learning, fellowship and transformation.')}/>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {leadershipSchool.photos.slice(0, 8).map(photo => <figure key={photo.src} className="overflow-hidden rounded-lg border border-border bg-card p-2">
            <img src={photo.src} alt={photo.caption[lang]} loading="lazy" className="aspect-[2/3] w-full rounded object-contain"/>
            <figcaption className="px-2 py-4 text-sm leading-6 text-muted-foreground">{photo.caption[lang]}</figcaption>
          </figure>)}
        </div>
        <p className="mt-12 border-t border-border pt-8 text-center font-serif text-xl leading-9">{leadershipSchool.tagline[lang]}</p>
      </div>
    </section>
  </main>;
}
