import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Language } from '@/components/year-end/Money';

const STORAGE_KEY = 'mount-calvary-language';
type LanguageValue = { lang: Language; setLang: (lang: Language) => void; t: (pt: string, en: string) => string };
const LanguageContext = createContext<LanguageValue | null>(null);

function storedLanguage(): Language {
  try { return window.localStorage.getItem(STORAGE_KEY) === 'EN' ? 'EN' : 'PT'; } catch { return 'PT'; }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(storedLanguage);
  useEffect(() => {
    document.documentElement.lang = lang === 'PT' ? 'pt-BR' : 'en';
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch { /* the choice still holds for this visit */ }
  }, [lang]);
  const t = useCallback((pt: string, en: string) => (lang === 'PT' ? pt : en), [lang]);
  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage must be used within LanguageProvider');
  return value;
}
