"use client";

import { useContext } from 'react';
import { LanguageContext, Language } from '@/components/providers';
import en from '@/locales/en.json';
import fr from '@/locales/fr.json';

const translations = { en, fr };

// Type helper to get nested object keys
type Path<T> = T extends object ? { [K in keyof T]: `${Exclude<K, symbol>}${"" | `.${Path<T[K]>}`}` }[keyof T] : never;
type TranslationKeys = Path<typeof en>;

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useTranslation must be used within a LanguageProvider");
  }
  const { language } = context;

  const t = (key: TranslationKeys): string => {
    const keys = key.split('.');
    let result: any = translations[language];
    for (const k of keys) {
      result = result?.[k];
      if (result === undefined) {
        // Fallback to English if key not found
        let fallbackResult: any = translations['en'];
        for (const fk of keys) {
            fallbackResult = fallbackResult?.[fk];
        }
        return fallbackResult || key;
      }
    }
    return result || key;
  };

  return { t, language: language as Language, setLanguage: context.setLanguage };
};
