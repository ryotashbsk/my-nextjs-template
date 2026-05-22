'use client';

import { createContext, useContext } from 'react';

import type { Locale } from '@/utils/i18n';
import type { ReactNode } from 'react';

const I18nContext = createContext<Locale>('ja');

type I18nProviderProps = {
  children: ReactNode;
  locale: Locale;
};

export const I18nProvider = ({ children, locale }: I18nProviderProps) => {
  return <I18nContext.Provider value={locale}>{children}</I18nContext.Provider>;
};

export const useLocale = () => useContext(I18nContext);
