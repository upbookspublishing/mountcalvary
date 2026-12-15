import { useEffect, useState } from 'react';
import { ArrowRight, Heart, LockKeyhole, Mail, Building2, CreditCard, Copy } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { submitContact } from '@/lib/contactSubmission';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { campaign, Currency, currencyForLanguage, convertAmount, donationAmounts, formatMoney, paypalLinkForLanguage, recurringLinkForLanguage, suggestedDonationAmount, zelleAvailableForLanguage } from '@/config/campaign';
import { Language } from './Money';
import qr from '@/assets/paypal-donation-qr.jpeg';
import tlccQr from '@/assets/tlcc-paypal-qr.jpeg.asset.json';
import devotional from '@/assets/i-will-lift-mine-eyes.png.asset.json';
export default function DonationBox({ lang, rate }: { lang: Language; rate: number }) {
  const t = (pt: string, en: string) => lang === 'PT' ? pt : en;
  const [currency, setCurrency] = useState<Currency>(currencyForLanguage(lang));
  const [mode, setMode] = useState('monthly');
  const [amount, setAmount] = useState('100');
  const [custom, setCustom] = useState(false);
  useEffect(() => { const c = currencyForLanguage(lang); setCurrency(c); setAmount(String(suggestedDonationAmount[c])); setCustom(false); }, [lang]);
  const [company, setCompany] = useState(false);
  const [copied, setCopied] = useState('');
  const copy = async (value: string) => {
    try { await navigator.clipboard.writeText(value); setCopied(value); } catch { setCopied('error'); }
  };
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [interest, setInterest] = useState('I want more information');
  const amounts = donationAmounts[currency];
  const paymentLink = mode === 'monthly' ? campaign.paymentLinks.monthly : mode === 'once' ? campaign.paymentLinks.once : campaign.paymentLinks.company;
  const recurringLink = recurringLinkForLanguage(lang);
  const paypalLink = paypalLinkForLanguage(lang);
  const donationQr = lang === 'EN' ? new URL(tlccQr.url, 'https://mountcalvary.lovable.app').href : qr;
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    try {
      await submitContact(form, window.location.hostname);
      setStatus('sent'); form.reset();
    } catch { setStatus('error'); }
  };
  return <section id="donation" className="scroll-mt-6 bg-accent py-16 md:py-24">
    <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
      <div><p className="campaign-kicker">{t('PARCEIROS FUNDADORES', 'FOUNDING PARTNERS')}</p><h2 className="mt-4 text-3xl leading-tight md:text-4xl">{t('O próximo capítulo começa com você.', 'The next chapter begins with you.')}</h2><p className="mt-5 leading-7 text-muted-foreground">{t('Uma contribuição. Uma família. Um legado que atravessa gerações. Escolha como deseja caminhar conosco.', 'One contribution. One family. A legacy across generations. Choose how you would like to partner with us.')}</p>
      <div className="mt-8 flex gap-3 border-t border-border pt-6"><LockKeyhole className="shrink-0 text-primary"/><p className="text-sm leading-6 text-muted-foreground">{t('Doações pelo QR Code oficial do PayPal. Nenhum pagamento é processado neste formulário.', 'Donate using TLCC’s official PayPal QR code. This form does not process a payment.')}</p></div>
      <img src={donationQr} alt={t('QR Code oficial do PayPal para doações', 'Official TLCC PayPal donation QR code')} className="mt-7 w-full max-w-[240px] rounded-lg" loading="lazy"/>
      <p className="mt-3 font-semibold">{t('Escaneie para doar com PayPal', 'Scan to donate through TLCC PayPal')}</p><p className="mt-2 break-all text-sm text-muted-foreground">{campaign.email}</p>
      {paypalLink && <Button asChild size="lg" className="mt-5 h-auto min-h-12 w-full whitespace-normal py-3"><a href={paypalLink} target="_blank" rel="noopener noreferrer"><CreditCard className="shrink-0"/>Donate through TLCC PayPal<ArrowRight className="shrink-0"/></a></Button>}
      {recurringLink && <div className="mt-7 border-t border-border pt-6">
        <Button asChild size="lg" className="h-auto min-h-12 w-full whitespace-normal py-3"><a href={recurringLink} target="_blank" rel="noopener noreferrer"><Heart className="shrink-0"/>Become a recurring partner<ArrowRight className="shrink-0"/></a></Button>
        <div className="mt-8">
          <p className="campaign-kicker">A gift for our partners</p>
          <img src={new URL(devotional.url, 'https://mountcalvary.lovable.app').href} alt="I Will Lift Mine Eyes devotional by Eneas Francisco and Vand Pires" loading="lazy" className="mx-auto mt-5 aspect-[768/1100] w-full max-w-[280px] object-contain"/>
          <h3 className="mt-5 text-2xl leading-tight">{campaign.devotionalGift.title}</h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">Recurring partners giving {formatMoney(campaign.devotionalGift.recurringAmountUsd, 'USD')} per month and donors making a one-time gift above {formatMoney(campaign.devotionalGift.oneTimeAboveUsd, 'USD')} will receive this devotional.</p>
        </div>
      </div>}
      </div>
      <div className="min-w-0 rounded-lg border border-border bg-card p-5 shadow-xl sm:p-8">
      <div className="mb-6 flex gap-2" aria-label={t('Moeda da contribuição', 'Donation currency')}>{(['BRL', 'USD'] as Currency[]).map(c => <Button key={c} variant={currency === c ? 'secondary' : 'outline'} aria-pressed={currency === c} className="flex-1 px-2" onClick={() => { setCurrency(c); setAmount(String(suggestedDonationAmount[c])); }}>{c === 'BRL' ? '🇧🇷 Reais (R$)' : '🇺🇸 Dollar (US$)'}</Button>)}</div>
      <Tabs value={mode} onValueChange={v => { setMode(v); setCompany(false); }}>
      <TabsList className="grid h-auto w-full grid-cols-3 p-1"><TabsTrigger value="monthly" className="px-1 py-3 text-xs sm:text-sm"><Heart className="mr-1 h-3 w-3"/>{t('Mensal', 'Monthly')}</TabsTrigger><TabsTrigger value="once" className="px-1 py-3 text-xs sm:text-sm">{t('Oferta única', 'One-time')}</TabsTrigger><TabsTrigger value="company" className="px-1 py-3 text-xs sm:text-sm">{t('Empresas', 'Business')}</TabsTrigger></TabsList>
      {['monthly', 'once', 'company'].map(m => <TabsContent key={m} value={m}>
      <h3 className="mt-6 text-xl">{m === 'monthly' ? t('Construa um legado, mês a mês.', 'Build a legacy, month by month.') : m === 'once' ? t('Um passo decisivo até 31/12.', 'A decisive step by December 31.') : t('Sua empresa pode fazer a diferença.', 'Your business can make a difference.')}</h3>
      {m === 'company' && <><p className="mt-4 text-sm leading-6 text-muted-foreground">{t('Converse com a equipe sobre patrocínio institucional e documentação. Benefícios fiscais dependem da entidade recebedora e da legislação aplicável.', 'Contact our team about institutional sponsorship and documentation. Tax benefits depend on the receiving entity and applicable law.')}</p><Button variant="outline" className="mt-4 w-full whitespace-normal" onClick={() => setCompany(v => !v)}><Building2/>{t('Incluir dados da empresa', 'Add business details')}</Button></>}
      <div className="mt-5 grid grid-cols-2 gap-3">{amounts.map((value) => <Button key={value} variant={!custom && amount === String(value) ? 'secondary' : 'outline'} aria-pressed={!custom && amount === String(value)} onClick={() => { setAmount(String(value)); setCustom(false); }} className="h-24 flex-col gap-1 whitespace-normal px-2">{value === suggestedDonationAmount[currency] && <span className="text-[10px] uppercase text-primary">{t('Valor sugerido', 'Suggested amount')}</span>}<span className="text-lg">{formatMoney(value, currency)}{m === 'monthly' ? t('/mês', '/mo') : ''}</span><span className="text-xs opacity-75">≈ {formatMoney(convertAmount(value, currency, currency === 'USD' ? 'BRL' : 'USD', rate), currency === 'USD' ? 'BRL' : 'USD')}</span></Button>)}</div>
      <Button variant="ghost" className="mt-2 w-full" onClick={() => { setCustom(true); setAmount(''); }}>{t('Outro valor', 'Other amount')}</Button>
      {custom && <label className="mt-3 block text-sm">{t('Valor da contribuição', 'Contribution amount')}<input type="number" min="1" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} className="campaign-input"/>{Number(amount) > 0 && <span>≈ {formatMoney(convertAmount(Number(amount), currency, currency === 'USD' ? 'BRL' : 'USD', rate), currency === 'USD' ? 'BRL' : 'USD')}</span>}</label>}
      {m === 'monthly' && <p className="mt-4 text-xs leading-5 text-muted-foreground">{t('Manifeste seu interesse em uma parceria mensal. A equipe confirmará a recorrência, o cancelamento e a prestação de contas antes da adesão.', 'Express your interest in monthly partnership. Our team will confirm recurring payments, cancellation and reporting before enrollment.')}</p>}
      </TabsContent>)}
      </Tabs>
      {(currency === 'BRL' || zelleAvailableForLanguage(lang)) && <div className="mt-6 border-y border-border py-5">
        <p className="text-sm font-semibold">{currency === 'BRL' ? t('Doar com PIX', 'Give with PIX') : t('Doar com Zelle', 'Give with Zelle')}</p>
        <p className="mt-2 break-all text-sm text-muted-foreground">{currency === 'BRL' ? campaign.pixKey : campaign.zelleAddress}</p>
        <Button type="button" variant="outline" className="mt-3 w-full" onClick={() => copy(currency === 'BRL' ? campaign.pixKey : campaign.zelleAddress)}><Copy/>{copied === (currency === 'BRL' ? campaign.pixKey : campaign.zelleAddress) ? t('Copiado!', 'Copied!') : currency === 'BRL' ? t('Copiar chave PIX', 'Copy PIX key') : t('Copiar e-mail Zelle', 'Copy Zelle email')}</Button>
        {copied === 'error' && <p role="alert" className="mt-2 text-xs text-destructive">{t('Copie o endereço manualmente.', 'Copy the address manually.')}</p>}
        <p className="mt-3 text-xs leading-5 text-muted-foreground">{t('Confirme o nome do destinatário no aplicativo antes de concluir. Este site não confirma transferências.', 'Verify the recipient in your payment app before completing. This website does not confirm transfers.')}</p>
      </div>}
      {paymentLink ? <Button asChild className="mt-6 w-full"><a href={paymentLink} target="_blank" rel="noopener noreferrer"><CreditCard/>{t('Doar agora', 'Donate now')}</a></Button> : <p className="mt-5 text-sm leading-6 text-muted-foreground">{t('Para parceria mensal ou outros meios de pagamento, envie seus dados abaixo. O QR Code oficial do PayPal também está disponível.', 'For monthly partnership or other payment methods, send your details below. The official PayPal QR code is also available.')}</p>}
      <form id="founding-partners" name="founding-partners" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submit} onChange={() => setStatus('idle')} className="mt-6 scroll-mt-6 border-t border-border pt-6">
      <input type="hidden" name="form-name" value="founding-partners"/><input name="bot-field" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true"/>
      <h3 className="mb-4 text-lg">{t('Entre em contato', 'Get in touch')}</h3>
      <div className="grid gap-4 sm:grid-cols-2">{[{name:'fullName',pt:'Nome completo',en:'Full name',type:'text',auto:'name'}, {name:'email',pt:'E-mail',en:'Email',type:'email',auto:'email'}, {name:'phone',pt:'Telefone / WhatsApp',en:'Phone / WhatsApp',type:'tel',auto:'tel'}, {name:'country',pt:'País',en:'Country',type:'text',auto:'country-name'}].map(f => <label key={f.name} className="text-sm">{t(f.pt,f.en)} *<input name={f.name} type={f.type} required autoComplete={f.auto} className="campaign-input"/></label>)}</div>
      {company && <div className="mt-4 grid gap-4 sm:grid-cols-2"><label className="text-sm">{t('Razão social', 'Company name')} *<input name="company" required className="campaign-input"/></label><label className="text-sm">EIN / CNPJ *<input name="taxId" required className="campaign-input"/></label></div>}
      <label className="mt-4 block text-sm">{t('Tenho interesse em', 'I am interested in')} *<select name="interest" required value={interest} onChange={e => setInterest(e.target.value)} className="campaign-input"><option value="I want more information">{t('Mais informações', 'More information')}</option><option value="Founding Partner">{t('Ser Parceiro Fundador', 'Becoming a Founding Partner')}</option><option value="Monthly Partner">{t('Parceria mensal', 'Monthly partnership')}</option><option value="One-time Donation">{t('Oferta única', 'One-time donation')}</option><option value="Business Partnership">{t('Parceria empresarial', 'Business partnership')}</option></select></label>
      <label className="mt-4 block text-sm">{t('Mensagem (opcional)', 'Message (optional)')}<textarea name="message" className="campaign-input min-h-20"/></label>
      <Button type="submit" disabled={status === 'sending'} className="mt-5 h-12 w-full whitespace-normal">{status === 'sending' ? t('Enviando…', 'Sending…') : t('Enviar contato', 'Send contact details')}<ArrowRight/></Button>
      {status === 'sent' && <p role="status" className="mt-4 text-sm">{t('Obrigado pelo interesse em ser Parceiro Fundador da Mount Calvary. Entraremos em contato em breve.', 'Thank you for your interest in becoming a Mount Calvary Founding Partner. We will contact you soon.')}</p>}
      {status === 'error' && <p role="alert" className="mt-4 text-sm text-destructive">{t('Não foi possível enviar. O formulário recebe contatos no site Netlify publicado; ou escreva para ', 'We could not submit. Contacts are accepted on the published Netlify website; or email ')}<a className="break-all underline" href={`mailto:${campaign.email}`}>{campaign.email}</a>.</p>}
      </form>
      <Button asChild variant={campaign.paymentLinks.whatsapp ? 'whatsapp' : 'link'} className="mt-3 h-auto w-full whitespace-normal"><a href={campaign.paymentLinks.whatsapp || `mailto:${campaign.email}`} target="_blank" rel="noopener noreferrer">{campaign.paymentLinks.whatsapp ? <WhatsAppIcon/> : <Mail/>}{t('Falar com a equipe de parcerias', 'Contact the partnerships team')}</a></Button>
      </div>
    </div>
    {lang === 'EN' && <section aria-labelledby="fiscal-sponsorship-title" className="mx-auto mt-12 max-w-6xl px-5">
      <div className="rounded-lg border border-primary/40 bg-card p-6 sm:p-8">
        <p className="campaign-kicker">U.S. donors · Fiscal sponsorship</p>
        <h2 id="fiscal-sponsorship-title" className="mt-3 text-2xl leading-tight sm:text-3xl">Advancing the Kingdom Together Through Generosity</h2>
        <div className="mt-6 space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
          <p>Total Life Christian Center (TLCC), a U.S.-based nonprofit religious organization, is honored to come alongside Mount Calvary Church of God in Christ (COGIC) in São Paulo, Brazil, as its fiscal sponsor, supporting its ministry, outreach, and community impact.</p>
          <p>Through this fiscal sponsorship, donations made in U.S. dollars (USD) are received and administered by Total Life Christian Center and are tax-deductible for U.S. federal income tax purposes to the extent permitted by law.</p>
          <p>Total Life Christian Center maintains oversight, control, and discretion over contributed funds to ensure their use in furtherance of approved charitable and religious purposes.</p>
          <p>Thank you for your generosity and partnership in advancing the Kingdom across nations.</p>
        </div>
        <div className="mt-6 border-t border-border pt-5 text-sm leading-6 text-muted-foreground">
          <p className="font-semibold text-foreground">TLCC-administered giving through PayPal</p>
          <p className="mt-2">While we await Givelify availability, U.S. donors can give through TLCC’s official PayPal donation link or QR code above. The tax-deductibility statement above applies to donations received and administered by TLCC through this PayPal destination, not automatically to the other payment methods listed on this page.</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2"><a href={paypalLink} target="_blank" rel="noopener noreferrer" className="break-all font-medium text-foreground underline">Donate through TLCC PayPal</a><a href={`mailto:${campaign.email}`} className="break-all font-medium text-foreground underline">Contact the partnerships team</a></div>
        </div>
      </div>
    </section>}
  </section>;
}
