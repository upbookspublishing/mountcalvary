import { GraduationCap, ImageIcon } from 'lucide-react';
import { PageHero, SectionHeading, EmptySlot } from '@/components/site/PageParts';
import { leadershipSchool } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';

export default function LeadershipSchool() {
  const { lang, t } = useLanguage();
  const steps = leadershipSchool.methodology[lang];
  return <main>
    <PageHero kicker={t('Escola de liderança', 'Leadership school')} title={leadershipSchool.name} lead={t('Formando líderes para servir a igreja, a cidade e as nações.', 'Equipping leaders to serve the church, the city and the nations.')}/>
    <section className="px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker={t('A escola em imagens', 'The school in pictures')} title={t('Turmas, aulas e formaturas.', 'Classes, lessons and graduations.')}/>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {leadershipSchool.photoUrls.map((url, index) => url
            ? <img key={index} src={url} alt={`${leadershipSchool.name} ${index + 1}`} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover"/>
            : <EmptySlot key={index} icon={ImageIcon} label={t('Foto em breve', 'Photo coming soon')} className="aspect-[4/3]"/>)}
        </div>
      </div>
    </section>
    <section className="bg-accent px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker={t('Metodologia', 'Methodology')} title={t('Como formamos líderes.', 'How we equip leaders.')}/>
        {steps.length
          ? <div className="mt-8 grid gap-8 md:grid-cols-3">{steps.map((step, index) => <div key={step.title} className="border-t-2 border-primary pt-5"><p className="text-xs text-muted-foreground">0{index + 1}</p><h3 className="mt-3 text-xl leading-8">{step.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{step.text}</p></div>)}</div>
          : <EmptySlot icon={GraduationCap} label={t('A metodologia da Mount Calvary School of Leadership será apresentada aqui em breve.', 'The methodology of the Mount Calvary School of Leadership will be presented here soon.')} className="mt-8 min-h-56 bg-card"/>}
      </div>
    </section>
  </main>;
}
