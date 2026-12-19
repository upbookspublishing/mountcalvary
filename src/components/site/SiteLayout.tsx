import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Facebook, Instagram, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { campaign } from '@/config/campaign';
import { navigation, siteIdentity } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';
import type { Language } from '@/components/year-end/Money';
import logo from '@/assets/logo.png';

export default function SiteLayout() {
  const { lang, setLang, t } = useLanguage();
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const isCampaign = pathname === '/campaign';

  useEffect(() => { setOpen(false); if (!hash) window.scrollTo(0, 0); }, [pathname, hash]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `border-b-2 py-2 text-sm font-semibold uppercase transition-colors hover:text-foreground ${isActive ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground'}`;

  return <div className={`year-end flex min-h-screen flex-col bg-background text-foreground ${isCampaign ? 'pb-24 md:pb-0' : ''}`}>
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label={t('COGIC Monte Calvário — início', 'Mount Calvary COGIC — home')}>
          <img src={logo} alt="" className="h-12 w-12 shrink-0 object-contain"/>
          <span className="text-sm font-semibold sm:text-lg">{siteIdentity.name[lang]}<span className="mt-1 block text-[10px] font-normal uppercase text-muted-foreground sm:text-xs">{siteIdentity.location[lang]}</span></span>
        </Link>
        <nav className="hidden items-center gap-4 xl:flex" aria-label={t('Menu principal', 'Main menu')}>
          <NavLink to="/" end className={linkClass}>{t('Início', 'Home')}</NavLink>
          {navigation.map(item => <NavLink key={item.path} to={item.path} className={linkClass}>{item.label[lang]}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <div className="flex rounded-md border border-border p-1" aria-label={t('Idioma', 'Language')}>
            {(['PT', 'EN'] as Language[]).map(l => <Button key={l} size="sm" variant={l === lang ? 'secondary' : 'ghost'} aria-pressed={l === lang} onClick={() => setLang(l)} className="h-8 px-2 text-xs">{l}</Button>)}
          </div>
          <Button variant="ghost" size="icon" className="xl:hidden" aria-expanded={open} aria-controls="site-menu" aria-label={open ? t('Fechar menu', 'Close menu') : t('Abrir menu', 'Open menu')} onClick={() => setOpen(value => !value)}>{open ? <X/> : <Menu/>}</Button>
        </div>
      </div>
      {open && <nav id="site-menu" className="border-t border-border px-5 py-2 xl:hidden" aria-label={t('Menu', 'Menu')}>
        <div className="mx-auto flex max-w-7xl flex-col">
          <NavLink to="/" end className={({ isActive }) => `border-b border-border py-3.5 text-sm font-semibold uppercase ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>{t('Início', 'Home')}</NavLink>
          {navigation.map(item => <NavLink key={item.path} to={item.path} className={({ isActive }) => `border-b border-border py-3.5 text-sm font-semibold uppercase last:border-b-0 ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>{item.label[lang]}</NavLink>)}
        </div>
      </nav>}
    </header>
    <div className="flex-1"><Outlet/></div>
    <footer className="border-t border-border bg-card px-5 py-8">
      <div className="mx-auto max-w-7xl">
        <nav className="flex flex-wrap gap-x-6 gap-y-2 border-b border-border pb-6 text-sm" aria-label={t('Menu do rodapé', 'Footer menu')}>
          {navigation.map(item => <Link key={item.path} to={item.path} className="text-muted-foreground hover:text-foreground">{item.label[lang]}</Link>)}
        </nav>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3"><img src={logo} alt="" className="h-10 w-10"/><p className="text-sm">{siteIdentity.name[lang]}<span className="block text-xs text-muted-foreground">{siteIdentity.location[lang]} • © 2026</span></p></div>
          <a href={`mailto:${campaign.email}`} className="break-all text-sm text-muted-foreground underline">{campaign.email}</a>
          <div className="pr-16"><p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{t('Acompanhe nossa comunidade', 'Follow our community')}</p><p className="text-sm text-muted-foreground">@cogicmontecalvario</p><div className="mt-2 flex items-center gap-2">
            <Button asChild variant="ghost" size="icon"><a href={campaign.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook"><Facebook/></a></Button>
            <Button asChild variant="ghost" size="icon"><a href={campaign.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"><Instagram/></a></Button>
          </div></div>
        </div>
      </div>
    </footer>
    {!isCampaign && <Button asChild variant="whatsapp" size="icon" className="fixed bottom-5 right-4 z-50 h-14 w-14 rounded-full shadow-xl"><a href={campaign.paymentLinks.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={t('Falar pelo WhatsApp', 'Chat on WhatsApp')} title="WhatsApp"><WhatsAppIcon className="!h-7 !w-7"/></a></Button>}
  </div>;
}
