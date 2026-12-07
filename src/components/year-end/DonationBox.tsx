import { useEffect, useState } from 'react';
import { ArrowRight, Heart, LockKeyhole, Mail, Building2, CreditCard, Copy, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { campaign, Currency, currencyForLanguage, convertAmount, formatMoney } from '@/config/campaign';
import { Language } from './Money';
import qr from '@/assets/paypal-donation-qr.jpeg';
export default function DonationBox({ lang, rate }: { lang: Language; rate: number }) {
  const t = (pt: string, en: string) => lang === 'PT' ? pt : en;
  const [currency, setCurrency] = useState<Currency>(currencyForLanguage(lang));
  const [mode, setMode] = useState('monthly');
  const [amount, setAmount] = useState('100');
  const [custom, setCustom] = useState(false);
  useEffect(() => { setCurrency(currencyForLanguage(lang)); setAmount(lang === 'PT' ? '250' : '100'); setCustom(false); }, [lang]);
  const [company, setCompany] = useState(false);
  const [copied, setCopied] = useState('');
  const copy = async (value: string) => {
    try { await navigator.clipboard.writeText(value); setCopied(value); } catch { setCopied('error'); }
  };
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const amounts = currency === 'USD' ? [50, 100, 250, 500] : [100, 250, 500, 1000];
  const paymentLink = mode === 'monthly' ? campaign.paymentLinks.monthly : mode === 'once' ? campaign.paymentLinks.once : campaign.paymentLinks.company;
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!window.location.hostname.endsWith('.netlify.app')) { setStatus('error'); return; }
    const form = event.currentTarget;
    const data = new FormData(form);
    const params = new URLSearchParams();
    data.forEach((value, key) => params.set(key, String(value)));
    params.set('message', `${data.get('message') || ''}\n${mode}: ${currency} ${amount}; ${data.get('company') || ''}; ${data.get('taxId') || ''}`);
    params.delete('company'); params.delete('taxId');
    setStatus('sending');
    try {
      const response = await fetch('/__forms.html', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: params.toString() });
      if (!response.ok) throw new Error('Submission refused');
      setStatus('sent'); form.reset();
    } catch { setStatus('error'); }
  };
  return <section id="donation" className="scroll-mt-6 bg-accent py-16 md:py-24">
    <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
      <div><p className="campaign-kicker">{t('PARCEIROS FUNDADORES', 'FOUNDING PARTNERS')}</p><h2 className="mt-4 text-3xl leading-tight md:text-4xl">{t('O próximo capítulo começa com você.', 'The next chapter begins with you.')}</h2><p className="mt-5 leading-7 text-muted-foreground">{t('Uma contribuição. Uma família. Um legado que atravessa gerações. Escolha como deseja caminhar conosco.', 'One contribution. One family. A legacy across generations. Choose how you would like to partner with us.')}</p>
      <div className="mt-8 flex gap-3 border-t border-border pt-6"><LockKeyhole className="shrink-0 text-primary"/><p className="text-sm leading-6 text-muted-foreground">{t('Doações pelo QR Code oficial do PayPal. Nenhum pagamento é processado neste formulário.', 'Donate using the official PayPal QR code. This form does not process a payment.')}</p></div>
      <img src={qr} alt={t('QR Code oficial do PayPal para doações', 'Official PayPal donation QR code')} className="mt-7 w-full max-w-[240px] rounded-lg" loading="lazy"/>
      <p className="mt-3 font-semibold">{t('Escaneie para doar com PayPal', 'Scan to donate with PayPal')}</p><p className="mt-2 break-all text-sm text-muted-foreground">{campaign.email}</p>
      </div>
      <div className="min-w-0 rounded-lg border border-border bg-card p-5 shadow-xl sm:p-8">
      <div className="mb-6 flex gap-2" aria-label={t('Moeda da contribuição', 'Donation currency')}>{(['BRL', 'USD'] as Currency[]).map(c => <Button key={c} variant={currency === c ? 'secondary' : 'outline'} aria-pressed={currency === c} className="flex-1 px-2" onClick={() => { setCurrency(c); setAmount(c === 'USD' ? '100' : '250'); }}>{c === 'BRL' ? '🇧🇷 Reais (R$)' : '🇺🇸 Dollar (US$)'}</Button>)}</div>
      <Tabs value={mode} onValueChange={v => { setMode(v); setCompany(false); }}>
      <TabsList className="grid h-auto w-full grid-cols-3 p-1"><TabsTrigger value="monthly" className="px-1 py-3 text-xs sm:text-sm"><Heart className="mr-1 h-3 w-3"/>{t('Mensal', 'Monthly')}</TabsTrigger><TabsTrigger value="once" className="px-1 py-3 text-xs sm:text-sm">{t('Oferta única', 'One-time')}</TabsTrigger><TabsTrigger value="company" className="px-1 py-3 text-xs sm:text-sm">{t('Empresas', 'Business')}</TabsTrigger></TabsList>
      {['monthly', 'once', 'company'].map(m => <TabsContent key={m} value={m}>
      <h3 className="mt-6 text-xl">{m === 'monthly' ? t('Construa um legado, mês a mês.', 'Build a legacy, month by month.') : m === 'once' ? t('Um passo decisivo até 31/12.', 'A decisive step by December 31.') : t('Sua empresa pode fazer a diferença.', 'Your business can make a difference.')}</h3>
      {m === 'company' && <><p className="mt-4 text-sm leading-6 text-muted-foreground">{t('Converse com a equipe sobre patrocínio institucional e documentação. Benefícios fiscais dependem da entidade recebedora e da legislação aplicável.', 'Contact our team about institutional sponsorship and documentation. Tax benefits depend on the receiving entity and applicable law.')}</p><Button variant="outline" className="mt-4 w-full whitespace-normal" onClick={() => setCompany(v => !v)}><Building2/>{t('Incluir dados da empresa', 'Add business details')}</Button></>}
      <div className="mt-5 grid grid-cols-2 gap-3">{amounts.map((value, i) => <Button key={value} variant={!custom && amount === String(value) ? 'secondary' : 'outline'} aria-pressed={!custom && amount === String(value)} onClick={() => { setAmount(String(value)); setCustom(false); }} className="h-24 flex-col gap-1 whitespace-normal px-2">{i === 1 && <span className="text-[10px] uppercase text-primary">{t('Valor sugerido', 'Suggested amount')}</span>}<span className="text-lg">{formatMoney(value, currency)}{m === 'monthly' ? t('/mês', '/mo') : ''}</span><span className="text-xs opacity-75">≈ {formatMoney(convertAmount(value, currency, currency === 'USD' ? 'BRL' : 'USD', rate), currency === 'USD' ? 'BRL' : 'USD')}</span></Button>)}</div>
      <Button variant="ghost" className="mt-2 w-full" onClick={() => { setCustom(true); setAmount(''); }}>{t('Outro valor', 'Other amount')}</Button>
      {custom && <label className="mt-3 block text-sm">{t('Valor da contribuição', 'Contribution amount')}<input type="number" min="1" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} className="campaign-input"/>{Number(amount) > 0 && <span>≈ {formatMoney(convertAmount(Number(amount), currency, currency === 'USD' ? 'BRL' : 'USD', rate), currency === 'USD' ? 'BRL' : 'USD')}</span>}</label>}
      {m === 'monthly' && <p className="mt-4 text-xs leading-5 text-muted-foreground">{t('Manifeste seu interesse em uma parceria mensal. A equipe confirmará a recorrência, o cancelamento e a prestação de contas antes da adesão.', 'Express your interest in monthly partnership. Our team will confirm recurring payments, cancellation and reporting before enrollment.')}</p>}
      </TabsContent>)}
      </Tabs>
      <div className="mt-6 border-y border-border py-5">
        <p className="text-sm font-semibold">{currency === 'BRL' ? t('Doar com PIX', 'Give with PIX') : t('Doar com Zelle', 'Give with Zelle')}</p>
        <p className="mt-2 break-all text-sm text-muted-foreground">{currency === 'BRL' ? campaign.pixKey : campaign.zelleAddress}</p>
        <Button type="button" variant="outline" className="mt-3 w-full" onClick={() => copy(currency === 'BRL' ? campaign.pixKey : campaign.zelleAddress)}><Copy/>{copied === (currency === 'BRL' ? campaign.pixKey : campaign.zelleAddress) ? t('Copiado!', 'Copied!') : currency === 'BRL' ? t('Copiar chave PIX', 'Copy PIX key') : t('Copiar e-mail Zelle', 'Copy Zelle email')}</Button>
        {copied === 'error' && <p role="alert" className="mt-2 text-xs text-destructive">{t('Copie o endereço manualmente.', 'Copy the address manually.')}</p>}
        <p className="mt-3 text-xs leading-5 text-muted-foreground">{t('Confirme o nome do destinatário no aplicativo antes de concluir. Este site não confirma transferências.', 'Verify the recipient in your payment app before completing. This website does not confirm transfers.')}</p>
      </div>
      {paymentLink ? <Button asChild className="mt-6 w-full"><a href={paymentLink} target="_blank" rel="noopener noreferrer"><CreditCard/>{t('Doar agora', 'Donate now')}</a></Button> : <p className="mt-5 text-sm leading-6 text-muted-foreground">{t('Para parceria mensal ou outros meios de pagamento, envie seus dados abaixo. O QR Code oficial do PayPal também está disponível.', 'For monthly partnership or other payment methods, send your details below. The official PayPal QR code is also available.')}</p>}
      <form name="founding-partners" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submit} className="mt-6 border-t border-border pt-6">
      <input type="hidden" name="form-name" value="founding-partners"/><input type="hidden" name="interest" value={mode === 'monthly' ? 'Monthly Partner' : mode === 'once' ? 'One-time Donation' : 'I want more information'}/><input name="bot-field" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true"/>
      <h3 className="mb-4 text-lg">{t('Vamos caminhar juntos?', 'Let’s partner together.')}</h3>
      <div className="grid gap-4 sm:grid-cols-2">{[{name:'fullName',pt:'Nome completo',en:'Full name',type:'text',auto:'name'}, {name:'email',pt:'E-mail',en:'Email',type:'email',auto:'email'}, {name:'phone',pt:'Telefone / WhatsApp',en:'Phone / WhatsApp',type:'tel',auto:'tel'}, {name:'country',pt:'País',en:'Country',type:'text',auto:'country-name'}].map(f => <label key={f.name} className="text-sm">{t(f.pt,f.en)} *<input name={f.name} type={f.type} required autoComplete={f.auto} className="campaign-input"/></label>)}</div>
      {company && <div className="mt-4 grid gap-4 sm:grid-cols-2"><label className="text-sm">{t('Razão social', 'Company name')} *<input name="company" required className="campaign-input"/></label><label className="text-sm">EIN / CNPJ *<input name="taxId" required className="campaign-input"/></label></div>}
      <label className="mt-4 block text-sm">{t('Mensagem (opcional)', 'Message (optional)')}<textarea name="message" className="campaign-input min-h-20"/></label>
      <Button type="submit" disabled={status === 'sending' || Number(amount) <= 0} className="mt-5 h-12 w-full whitespace-normal">{status === 'sending' ? t('Enviando…', 'Sending…') : t('Quero ser Parceiro Fundador', 'Become a Founding Partner')}<ArrowRight/></Button>
      {status === 'sent' && <p role="status" className="mt-4 text-sm">{t('Obrigado pelo interesse em ser Parceiro Fundador da Mount Calvary. Entraremos em contato em breve.', 'Thank you for your interest in becoming a Mount Calvary Founding Partner. We will contact you soon.')}</p>}
      {status === 'error' && <p role="alert" className="mt-4 text-sm text-destructive">{t('Não foi possível enviar. O formulário recebe contatos no site Netlify publicado; ou escreva para ', 'We could not submit. Contacts are accepted on the published Netlify website; or email ')}<a className="break-all underline" href={`mailto:${campaign.email}`}>{campaign.email}</a>.</p>}
      </form>
      <Button asChild variant="link" className="mt-3 h-auto w-full whitespace-normal"><a href={campaign.paymentLinks.whatsapp || `mailto:${campaign.email}`} target="_blank" rel="noopener noreferrer">{campaign.paymentLinks.whatsapp ? <MessageCircle/> : <Mail/>}{t('Falar com a equipe de parcerias', 'Contact the partnerships team')}</a></Button>
      </div>
    </div>
  </section>;
}
