import { useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import building from '@/assets/hero-building.png';
import worship from '@/assets/church-worship.webp.asset.json';
import congregation from '@/assets/church-congregation.webp.asset.json';
import community from '@/assets/church-community-group.jpg.asset.json';
import type { Language } from './Money';

// An absolute Lovable asset origin also serves these images on Netlify.
const assetUrl = (url: string) => new URL(url, 'https://mountcalvary.lovable.app').href;
const slides = [
  { src: building, pt: 'Prédio da Monte Calvário em São Paulo', en: 'Mount Calvary building in São Paulo' },
  { src: assetUrl(worship.url), pt: 'Equipe de louvor da Monte Calvário', en: 'Mount Calvary worship team' },
  { src: assetUrl(congregation.url), pt: 'Comunidade reunida em adoração', en: 'Congregation gathered in worship' },
  { src: assetUrl(community.url), pt: 'Equipe da Monte Calvário em ação missionária', en: 'Mount Calvary team on mission outreach' },
];

export default function HeroCarousel({ lang }: { lang: Language }) {
  const [viewport, api] = useEmblaCarousel({ loop: true, duration: 45 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const t = (pt: string, en: string) => lang === 'PT' ? pt : en;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!api) return;
    const update = () => setActive(api.selectedScrollSnap());
    api.on('select', update);
    return () => { api.off('select', update); };
  }, [api]);

  useEffect(() => {
    if (!api || paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) api.scrollNext();
    }, 6500);
    return () => window.clearInterval(timer);
  }, [api, paused, reducedMotion]);

  const select = (index: number) => { setPaused(true); api?.scrollTo(index, reducedMotion); };
  return <>
    <div ref={viewport} className="absolute inset-0 overflow-hidden" role="region" aria-roledescription="carousel" aria-label={t('Fotos da Monte Calvário', 'Mount Calvary photos')}>
      <div className="flex h-full touch-pan-y">
        {slides.map((slide, index) => <div key={slide.src} className="relative h-full min-w-0 flex-[0_0_100%]" aria-hidden={active !== index}>
          <img src={slide.src} alt={lang === 'PT' ? slide.pt : slide.en} className="h-full w-full object-cover object-center" draggable={false} />
        </div>)}
      </div>
    </div>
    <div className="absolute inset-x-0 bottom-4 z-10 mx-auto flex max-w-6xl items-center justify-end gap-2 px-5">
      <div className="flex items-center gap-1 rounded-md border border-secondary-foreground/30 bg-secondary/80 p-1">
        <Button variant="ghost" size="icon" className="h-9 w-9 text-secondary-foreground hover:bg-secondary-foreground/15 hover:text-secondary-foreground" aria-label={t('Foto anterior', 'Previous photo')} title={t('Foto anterior', 'Previous photo')} onClick={() => { setPaused(true); api?.scrollPrev(reducedMotion); }}><ArrowLeft /></Button>
        {slides.map((slide, index) => <Button key={slide.src} variant="ghost" size="icon" className="h-8 w-8 hover:bg-secondary-foreground/15" aria-label={`${t('Mostrar foto', 'Show photo')} ${index + 1}`} aria-pressed={active === index} onClick={() => select(index)}><span className={`h-2 w-2 rounded-full ${active === index ? 'bg-primary' : 'bg-secondary-foreground/50'}`} /></Button>)}
        <Button variant="ghost" size="icon" className="h-9 w-9 text-secondary-foreground hover:bg-secondary-foreground/15 hover:text-secondary-foreground" aria-label={t('Próxima foto', 'Next photo')} title={t('Próxima foto', 'Next photo')} onClick={() => { setPaused(true); api?.scrollNext(reducedMotion); }}><ArrowRight /></Button>
        {!reducedMotion && <Button variant="ghost" size="icon" className="h-9 w-9 text-secondary-foreground hover:bg-secondary-foreground/15 hover:text-secondary-foreground" aria-label={paused ? t('Retomar carrossel', 'Resume carousel') : t('Pausar carrossel', 'Pause carousel')} title={paused ? t('Retomar carrossel', 'Resume carousel') : t('Pausar carrossel', 'Pause carousel')} onClick={() => setPaused(value => !value)}>{paused ? <Play /> : <Pause />}</Button>}
      </div>
    </div>
  </>;
}