import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { languages, translateTeacherBio, translateText } from './translations';

const LanguageContext = createContext(null);
const storageKey = 'oxinity.language';

function getInitialLocale() {
  const savedLocale = window.localStorage.getItem(storageKey);
  return languages.some((language) => language.code === savedLocale) ? savedLocale : 'en';
}

export function LanguageProvider({ children }) {
  const [locale, setLocaleState] = useState(getInitialLocale);

  const setLocale = useCallback((nextLocale) => {
    if (!languages.some((language) => language.code === nextLocale)) return;
    window.localStorage.setItem(storageKey, nextLocale);
    setLocaleState(nextLocale);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = translateText('Oxinity — Teaching & Learning Accelerator', locale);
  }, [locale]);

  const t = useCallback((text, values) => translateText(text, locale, values), [locale]);
  const contextValue = useMemo(() => ({
    locale,
    languages,
    setLocale,
    t,
    translateTeacherBio: (bio) => translateTeacherBio(bio, locale),
  }), [locale, setLocale, t]);

  return <LanguageContext.Provider value={contextValue}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
}
