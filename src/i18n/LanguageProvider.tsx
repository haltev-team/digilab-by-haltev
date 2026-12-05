'use client';

import { useRouter } from 'next/navigation';
import React, { createContext, useCallback, useContext, useState } from 'react';
import { DICTIONARY, Dictionary } from './dictionary';
import { LANG_COOKIE, Lang } from './lang';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** UI strings for the active language. */
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  initialLang,
  children,
}: {
  initialLang: Lang;
  children: React.ReactNode;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const router = useRouter();

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = next;
    // Re-render server parts (browser-tab title, search descriptions) in the new language.
    router.refresh();
  }, [router]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: DICTIONARY[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside <LanguageProvider>.');
  }
  return ctx;
}

/** Compact ID / EN switch used in the navbar. */
export function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={`flex w-fit shrink-0 items-center gap-0.5 rounded-xl bg-slate-100 p-1 ${className}`}
    >
      {(['id', 'en'] as Lang[]).map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={lang === option}
          onClick={() => setLang(option)}
          className={`px-2.5 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors cursor-pointer ${
            lang === option ? 'bg-white text-[#0066FF] shadow-sm' : 'text-[#64748B] hover:text-[#0F172A]'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
