import { useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight, ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptySlot } from './PageParts';

export type CarouselPhoto = { src: string; alt: string; fit?: 'contain' | 'cover' };

export default function PhotoCarousel({ photos, label, previousLabel, nextLabel, emptyLabel }: { photos: (CarouselPhoto | null)[]; label: string; previousLabel: string; nextLabel: string; emptyLabel: string }) {
  const [viewport, api] = useEmblaCarousel({ loop: true, align: 'start' });
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (!api) return;
    const update = () => setActive(api.selectedScrollSnap());
    update();
    api.on('select', update);
    return () => { api.off('select', update); };
  }, [api]);
  return <div role="region" aria-roledescription="carousel" aria-label={label}>
    <div ref={viewport} className="overflow-hidden">
      <div className="-ml-4 flex touch-pan-y">
        {photos.map((photo, index) => <div key={index} className="min-w-0 flex-[0_0_88%] pl-4 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
          {photo
            ? <img src={photo.src} alt={photo.alt} loading="lazy" draggable={false} className={`aspect-[4/3] w-full rounded-lg bg-secondary ${photo.fit === 'contain' ? 'object-contain' : 'object-cover'}`}/>
            : <EmptySlot icon={ImageIcon} label={emptyLabel} className="aspect-[4/3]"/>}
        </div>)}
      </div>
    </div>
    <div className="mt-5 flex items-center justify-between gap-4">
      <p className="text-sm tabular-nums text-muted-foreground" aria-live="polite">{active + 1} / {photos.length}</p>
      <div className="flex gap-2">
        <Button variant="outline" size="icon" aria-label={previousLabel} title={previousLabel} onClick={() => api?.scrollPrev()}><ArrowLeft/></Button>
        <Button variant="outline" size="icon" aria-label={nextLabel} title={nextLabel} onClick={() => api?.scrollNext()}><ArrowRight/></Button>
      </div>
    </div>
  </div>;
}
