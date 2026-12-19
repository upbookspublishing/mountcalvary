import { useEffect } from 'react';
import { ArrowRight, CalendarDays, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import HeroCarousel from '@/components/year-end/HeroCarousel';
import PhotoCarousel from '@/components/site/PhotoCarousel';
import { SectionHeading } from '@/components/site/PageParts';
import { churchEvents, homePhotos, siteIdentity } from '@/config/site';
import { campaign, currencyForLanguage, formatMoney } from '@/config/campaign';
import { useLanguage } from '@/hooks/useLanguage';
import { useExchangeRate } from '@/hooks/useExchangeRate';
import { Money } from '@/components/year-end/Money';

export default function Index() {
  const { lang, t } = useLanguage();
  const { rate, live, loading } = useExchangeRate();
  useEffect(() => { document.title = t('Bem-vindo à Monte Calvário', 'Welcome to Mount Calvary') + ` | ${siteIdentity.name[lang]}`; }, [t, lang]);
  return <main>
    <section aria-labelledby="welcome-title" className="relative isolate overflow-hidden bg-secondary text-secondary-foreground">
      <HeroCarousel lang={lang}/>
      <div className="campaign-photo-overlay pointer-events-none absolute inset-0"/>
      <div className="relative mx-auto flex min-h-[600px] max-w-6xl items-center px-5 pb-24 pt-16 md:min-h-[680px] md:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow">{t('Bem-vindo à COGIC Monte Calvário', 'Welcome to Mount Calvary COGIC')}</p>
          <div className="mt-5 rounded-lg border border-primary/50 bg-secondary/80 p-4 sm:p-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-primary">{t('Meta 31 de Dezembro 2026', 'December 31, 2026 Goal')}</p>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Money amount={campaign.yearEndSprintGoal} baseCurrency={campaign.yearEndCurrency} currency={currencyForLanguage(lang)} rate={rate}/>
              <Button asChild><Link to="/partner">{t('Seja um parceiro', 'Become a partner')}<ArrowRight/></Link></Button>
            </div>
            <p role="status" className="mt-3 text-xs text-secondary-foreground/75">{loading ? t('Consultando cotação…', 'Checking exchange rate…') : live ? t('Cotação comercial atual', 'Current commercial exchange rate') : t('Cotação de referência (consulta indisponível)', 'Reference exchange rate (live rate unavailable)')} · 1 USD ≈ {formatMoney(rate, 'BRL', 2)}</p>
          </div>
          <h1 id="welcome-title" className="mt-6 text-4xl leading-tight sm:text-5xl lg:text-6xl">{t('Uma comunidade de fé.', 'A community of faith.')}<span className="mt-2 block text-primary">{t('Um lugar para pertencer.', 'A place to belong.')}</span></h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-secondary-foreground/85">{t('Em São Paulo, uma igreja que adora a Deus, fortalece famílias e caminha junto para servir nossa cidade e as nações.', 'In São Paulo, a church worshiping God, strengthening families, and walking together to serve our city and the nations.')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" asChild><Link to="/our-history">{t('Conheça nossa história', 'Discover our history')}<ArrowRight/></Link></Button>
            <Button size="lg" variant="outline" asChild className="border-secondary-foreground/50 bg-secondary/30 text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary"><Link to="/#events"><CalendarDays/>{t('Veja nossa agenda', 'View our schedule')}</Link></Button>
          </div>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-secondary-foreground/70">{t('Adorar. Capacitar. Enviar.', 'Worship. Equip. Send.')}</p>
        </div>
      </div>
    </section>

    <section aria-labelledby="community-title" className="px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><p className="campaign-kicker uppercase">{t('A vida na Monte Calvário', 'Life at Mount Calvary')}</p><h2 id="community-title" className="mt-3 max-w-2xl text-3xl leading-tight md:text-4xl">{t('Pessoas. Fé. Comunhão.', 'People. Faith. Fellowship.')}</h2></div>
          <Link to="/media" className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">{t('Conheça nosso ministério', 'Explore our ministry')}<ArrowRight className="h-4 w-4"/></Link>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-2">
          <figure className="overflow-hidden rounded-lg bg-accent md:row-span-2"><img src={homePhotos[1].src} alt={homePhotos[1].caption[lang]} loading="lazy" className="aspect-[3/2] h-full min-h-72 w-full object-cover"/></figure>
          {[3, 4].map(index => <figure key={index} className="relative overflow-hidden rounded-lg bg-secondary"><img src={homePhotos[index].src} alt={homePhotos[index].caption[lang]} loading="lazy" className="aspect-[2/1] w-full object-cover"/><figcaption className="absolute inset-x-0 bottom-0 bg-secondary/80 px-5 py-3 text-sm text-secondary-foreground">{homePhotos[index].caption[lang]}</figcaption></figure>)}
        </div>
        <div className="mt-12 border-t border-border pt-8">
          <p className="mb-5 text-sm text-muted-foreground">{t('Momentos que fazem parte da nossa caminhada.', 'Moments from our journey together.')}</p>
          <PhotoCarousel photos={homePhotos.map(photo => ({ src: photo.src, alt: photo.caption[lang], fit: 'contain' }))} label={t('Galeria da nossa comunidade', 'Our community gallery')} previousLabel={t('Foto anterior da galeria', 'Previous gallery photo')} nextLabel={t('Próxima foto da galeria', 'Next gallery photo')} emptyLabel={t('Foto em breve', 'Photo coming soon')}/>
        </div>
      </div>
    </section>

    <section id="events" aria-labelledby="events-title" className="scroll-mt-6 bg-accent px-5 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div><p className="campaign-kicker uppercase">{t('Nossa agenda', 'Our schedule')}</p><h2 id="events-title" className="mt-3 text-3xl leading-tight md:text-4xl">{t('Vamos nos encontrar.', 'Let’s gather together.')}</h2><p className="mt-5 max-w-sm leading-7 text-muted-foreground">{t('Acompanhe nossos cultos, encontros e eventos da comunidade.', 'Stay connected with our worship services, gatherings, and community events.')}</p></div>
        <div>
          {churchEvents.length ? <div className="space-y-4">{churchEvents.map((event, index) => <article key={index} className="rounded-lg border border-border bg-card p-6"><p className="text-sm font-semibold text-muted-foreground">{event.day[lang]}</p><h3 className="mt-2 text-xl">{event.title[lang]}</h3>{event.time && <p className="mt-4 flex items-center gap-2 text-sm"><Clock className="h-4 w-4 text-primary"/>{event.time}</p>}{event.location && <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="h-4 w-4 text-primary"/>{event.location[lang]}</p>}</article>)}</div> : <div className="rounded-lg border border-border bg-card p-8"><CalendarDays className="h-8 w-8 text-primary"/><h3 className="mt-5 text-xl">{t('Agenda em breve', 'Schedule coming soon')}</h3><p className="mt-3 leading-7 text-muted-foreground">{t('Os dias e horários serão publicados aqui. Fale conosco para conhecer a programação atual.', 'Dates and times will be published here. Contact us for the current schedule.')}</p><Button asChild variant="outline" className="mt-6"><a href={campaign.paymentLinks.whatsapp} target="_blank" rel="noopener noreferrer">{t('Pergunte sobre nossa agenda', 'Ask about our schedule')}<ArrowRight/></a></Button></div>}
          <p className="mt-5 text-sm text-muted-foreground">{t('Horários locais de São Paulo. Para os encontros mensais, confirme o horário com nossa equipe.', 'Times are local to São Paulo. Please contact our team to confirm times for monthly gatherings.')}</p>
          <a href={campaign.paymentLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">{t('Fale com nossa equipe', 'Contact our team')}<ArrowRight className="h-4 w-4"/></a>
        </div>
      </div>
    </section>
    <section className="px-5 py-12"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 border-y border-border py-8"><SectionHeading kicker={t('Um milagre em movimento', 'A miracle in motion')} title={t('Faça parte do próximo capítulo.', 'Be part of the next chapter.')}/><Button asChild variant="outline" size="lg"><Link to="/campaign">{t('Conheça a campanha', 'Explore the campaign')}<ArrowRight/></Link></Button></div></section>
  </main>;
}
