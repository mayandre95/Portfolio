import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

import strings from './strings';

const STORAGE_KEY = 'lang';
const LANGUAGES = ['en', 'fr'];

// Saved choice first, then the browser language, English otherwise
const initialLanguage = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.includes(saved)) return saved;
  } catch (e) {
    // localStorage can be blocked (private mode): fall back to the browser language
  }
  return (navigator.language || '').toLowerCase().startsWith('fr') ? 'fr' : 'en';
};

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = strings[lang].pageTitle;
    document.querySelector('meta[name="description"]')
      ?.setAttribute('content', strings[lang].pageDescription);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // ignore: the choice just won't be remembered
    }
  }, [lang]);

  const value = useMemo(() => ({
    lang,
    setLang,
    t: strings[lang],
    // data.json fields are either plain values or { en, fr }
    tr: (field) => (field && typeof field === 'object' && !Array.isArray(field) && 'en' in field
      ? (field[lang] ?? field.en)
      : field),
  }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);
