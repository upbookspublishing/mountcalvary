import { useEffect, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { PlayCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { youtubeEmbedUrl, siteIdentity } from '@/config/site';

import { useLanguage } from '@/hooks/useLanguage';

export function PageHero({ kicker, title, lead }: { kicker: string; title: string; lead?: string }) {
  const { lang } = useLanguage();
  useEffect(() => { document.title = `${title} | ${siteIdentity.name[lang]}`; }, [title, lang]);
  return <section className="bg-secondary text-secondary-foreground">
    <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
      <p className="campaign-kicker uppercase">{kicker}</p>
      <h1 className="mt-4 max-w-3xl text-3xl leading-tight sm:text-5xl">{title}</h1>
      {lead && <p className="mt-5 max-w-2xl text-base leading-7 text-secondary-foreground/85">{lead}</p>}
    </div>
  </section>;
}

export function SectionHeading({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return <div><p className="campaign-kicker uppercase">{kicker}</p><h2 className="mt-3 text-3xl leading-tight md:text-4xl">{title}</h2>{children}</div>;
}

/** A reserved space, shown until the owner supplies the real content. */
export function EmptySlot({ icon: Icon, label, className }: { icon: LucideIcon; label: string; className?: string }) {
  return <div className={cn('flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border bg-accent p-6 text-center text-sm text-muted-foreground', className)}>
    <Icon className="h-7 w-7 text-primary" aria-hidden="true"/><span>{label}</span>
  </div>;
}

export function VideoSlot({ video, title, emptyLabel }: { video: string; title: string; emptyLabel: string }) {
  const src = youtubeEmbedUrl(video);
  return src
    ? <iframe src={src} title={title} loading="lazy" className="aspect-video w-full rounded-lg border border-border" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen/>
    : <EmptySlot icon={PlayCircle} label={emptyLabel} className="aspect-video"/>;
}
