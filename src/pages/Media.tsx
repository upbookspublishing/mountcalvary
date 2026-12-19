import PhotoCarousel, { type CarouselPhoto } from '@/components/site/PhotoCarousel';
import { PageHero, SectionHeading, VideoSlot } from '@/components/site/PageParts';
import { mediaVideos } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';
import building from '@/assets/hero-building.png';
import leaders from '@/assets/leaders.png';
import worship from '@/assets/church-worship.webp.asset.json';
import congregation from '@/assets/church-congregation.webp.asset.json';
import community from '@/assets/church-community-group.jpg.asset.json';
import service from '@/assets/community-service-clothing.jpg.asset.json';
import evangelism from '@/assets/evangelism-outreach.jpg.asset.json';
import gathering from '@/assets/church-gathering-auditorium.jpg.asset.json';

// An absolute Lovable asset origin also serves these images on Netlify.
const assetUrl = (url: string) => new URL(url, 'https://mountcalvary.lovable.app').href;

export default function Media() {
  const { lang, t } = useLanguage();
  // Ten spaces; null stays open until the photo is supplied.
  const photos: (CarouselPhoto | null)[] = [
    { src: assetUrl(worship.url), alt: t('Equipe de louvor da Monte Calvário', 'Mount Calvary worship team') },
    { src: assetUrl(congregation.url), alt: t('Comunidade reunida em adoração', 'Congregation gathered in worship') },
    { src: assetUrl(community.url), alt: t('Equipe da Monte Calvário em ação missionária', 'Mount Calvary team on mission outreach') },
    { src: assetUrl(service.url), alt: t('Voluntários organizando doações de roupas', 'Volunteers organizing clothing donations') },
    { src: assetUrl(evangelism.url), alt: t('Ação de evangelismo', 'Evangelism outreach') },
    { src: assetUrl(gathering.url), alt: t('Congregação reunida no auditório', 'Congregation gathered in the auditorium') },
    { src: building, alt: t('Prédio da Monte Calvário em São Paulo', 'Mount Calvary building in São Paulo') },
    { src: leaders, alt: t('Bispo Eneas Francisco e Missionária Evangelista Vand Pires', 'Bishop Eneas Francisco & Missionary Evangelist Vand Pires') },
    null,
    null,
  ];
  return <main>
    <PageHero kicker={t('Mídia', 'Media')} title={t('Assista e veja a Monte Calvário em movimento.', 'Watch and see Mount Calvary in motion.')} lead={t('Vídeos e fotos do ministério em São Paulo.', 'Videos and photos from the ministry in São Paulo.')}/>
    <section className="px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker={t('Vídeos', 'Videos')} title={t('Mensagens e momentos.', 'Messages and moments.')}/>
        <div key={lang} className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mediaVideos[lang].map((video, index) => <VideoSlot key={index} video={video} title={`${t('Vídeo', 'Video')} ${index + 1}`} emptyLabel={t('Vídeo em breve', 'Video coming soon')}/>)}
        </div>
      </div>
    </section>
    <section className="bg-accent px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker={t('Fotos', 'Photos')} title={t('Nossa comunidade em imagens.', 'Our community in pictures.')}/>
        <div className="mt-8"><PhotoCarousel photos={photos} label={t('Galeria de fotos', 'Photo gallery')} previousLabel={t('Foto anterior', 'Previous photo')} nextLabel={t('Próxima foto', 'Next photo')} emptyLabel={t('Foto em breve', 'Photo coming soon')}/></div>
      </div>
    </section>
  </main>;
}
