import { FileText, UserRound } from 'lucide-react';
import { PageHero, SectionHeading, EmptySlot, VideoSlot } from '@/components/site/PageParts';
import { pastor, pastorVideos } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';

export default function OurPastor() {
  const { lang, t } = useLanguage();
  const biography = pastor.biography[lang];
  const name = pastor.localizedName[lang];
  return <main>
    <PageHero kicker={t('Nosso pastor', 'Our pastor')} title={name} lead={t('Igreja de Deus em Cristo Monte Calvário — São Paulo, Brasil', 'Mount Calvary Church of God in Christ — São Paulo, Brazil')}/>
    <section className="px-5 py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <aside className="space-y-8">
          {pastor.photoUrl
            ? <figure><img src={pastor.photoUrl} alt={name} className="aspect-square w-full rounded-lg object-contain bg-secondary"/><figcaption className="mt-3 text-sm text-muted-foreground">{name}</figcaption></figure>
            : <EmptySlot icon={UserRound} label={t('Foto do Bispo Eneas Francisco em breve', 'Photo of Bishop Eneas Francisco coming soon')} className="aspect-[4/5]"/>}
          <figure><img src={pastor.couplePhotoUrl} alt={t('Bispo Eneas Francisco e Missionária Vand Pires', 'Bishop Eneas Francisco and Missionary Vand Pires')} loading="lazy" className="h-auto w-full rounded-lg"/><figcaption className="mt-3 text-sm text-muted-foreground">{t('Bispo Eneas Francisco e Missionária Vand Pires', 'Bishop Eneas Francisco and Missionary Vand Pires')}</figcaption></figure>
        </aside>
        <article>
          <SectionHeading kicker={t('Biografia', 'Biography')} title={name}/>
          {biography.length
            ? <div className="mt-6 space-y-5 text-base leading-8 text-muted-foreground">{biography.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            : <EmptySlot icon={FileText} label={t('A biografia será publicada aqui em breve.', 'The biography will be published here soon.')} className="mt-6 min-h-64"/>}
        </article>
      </div>
    </section>
    <section className="border-t border-border px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker={t('Em imagens', 'In pictures')} title={t('Ministério, literatura e serviço', 'Ministry, literature, and service')}/>
        <div className="mt-8 grid items-start gap-6 md:grid-cols-3">
          {pastor.photos.map(photo => <figure key={photo.src}><img src={photo.src} alt={photo.caption[lang]} loading="lazy" className="h-auto w-full rounded-lg"/><figcaption className="mt-3 text-sm leading-6 text-muted-foreground">{photo.caption[lang]}</figcaption></figure>)}
        </div>
      </div>
    </section>
    <section className="bg-accent px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker={t('Vídeos', 'Videos')} title={t('Mensagens do Bispo Eneas Francisco.', 'Messages from Bishop Eneas Francisco.')}/>
        <div key={lang} className="mt-8 grid gap-6 md:grid-cols-3">
          {pastorVideos[lang].map((video, index) => <VideoSlot key={index} video={video} title={`${t('Mensagem', 'Message')} ${index + 1}`} emptyLabel={t('Vídeo em breve', 'Video coming soon')}/>)}
        </div>
      </div>
    </section>
  </main>;
}
