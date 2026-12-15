import { FileText, UserRound } from 'lucide-react';
import { PageHero, SectionHeading, EmptySlot, VideoSlot } from '@/components/site/PageParts';
import { pastor, pastorVideos } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';

export default function OurPastor() {
  const { lang, t } = useLanguage();
  const biography = pastor.biography[lang];
  return <main>
    <PageHero kicker={t('Nosso pastor', 'Our pastor')} title={pastor.name} lead="Mount Calvary Church of God in Christ — São Paulo, Brazil"/>
    <section className="px-5 py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        {pastor.photoUrl
          ? <img src={pastor.photoUrl} alt={pastor.name} className="aspect-[4/5] w-full rounded-lg object-cover"/>
          : <EmptySlot icon={UserRound} label={t('Foto do Bishop Eneas Francisco em breve', 'Photo of Bishop Eneas Francisco coming soon')} className="aspect-[4/5]"/>}
        <article>
          <SectionHeading kicker={t('Biografia', 'Biography')} title={pastor.name}/>
          {biography.length
            ? <div className="mt-6 space-y-5 text-base leading-8 text-muted-foreground">{biography.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            : <EmptySlot icon={FileText} label={t('A biografia será publicada aqui em breve.', 'The biography will be published here soon.')} className="mt-6 min-h-64"/>}
        </article>
      </div>
    </section>
    <section className="bg-accent px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker={t('Vídeos', 'Videos')} title={t('Mensagens do Bishop Eneas Francisco.', 'Messages from Bishop Eneas Francisco.')}/>
        <div key={lang} className="mt-8 grid gap-6 md:grid-cols-3">
          {pastorVideos[lang].map((video, index) => <VideoSlot key={index} video={video} title={`${t('Mensagem', 'Message')} ${index + 1}`} emptyLabel={t('Vídeo em breve', 'Video coming soon')}/>)}
        </div>
      </div>
    </section>
  </main>;
}
