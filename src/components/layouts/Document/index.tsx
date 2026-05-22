import '@/styles/global.scss';

import clsx from 'clsx';
import { BIZ_UDGothic } from 'next/font/google';

import { Initialize } from '@/components/Initialize';
import { Header } from '@/components/layouts/Header';
import { SITE_DESCRIPTIONS, SITE_TITLE, SITE_URL } from '@/constants/setting';
import { I18nProvider } from '@/contexts/I18nContext';
import { localeConfig } from '@/utils/i18n';

import styles from './index.module.scss';

import type { Locale } from '@/utils/i18n';
import type { Metadata, Viewport } from 'next';
import type React from 'react';

const bizUDGothic = BIZ_UDGothic({
  subsets: ['latin'],
  variable: '--font-biz-ud-gothic',
  weight: ['400', '700'],
  preload: false
});

export const viewport: Viewport = {
  themeColor: '#000',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover'
};

export const createSiteMetadata = (locale: Locale): Metadata => {
  const description = SITE_DESCRIPTIONS[locale];

  return {
    title: {
      default: SITE_TITLE,
      template: `%s | ${SITE_TITLE}`
    },
    description,
    openGraph: {
      title: SITE_TITLE,
      description,
      url: SITE_URL,
      siteName: SITE_TITLE,
      locale: localeConfig[locale].ogLocale,
      type: 'website',
      images: [
        {
          url: `${SITE_URL}images/ogp.png`,
          width: 1200,
          height: 630
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: SITE_TITLE,
      description,
      images: [`${SITE_URL}images/ogp.png`]
    },
    appleWebApp: {
      title: SITE_TITLE,
      statusBarStyle: 'black-translucent'
    }
  };
};

type DocumentProps = Readonly<{
  children: React.ReactNode;
  locale: Locale;
}>;

export const Document = ({ children, locale }: DocumentProps) => {
  return (
    <html lang={localeConfig[locale].htmlLang} className={clsx([bizUDGothic.variable])}>
      <body>
        <I18nProvider locale={locale}>
          <Initialize />
          <div className={styles.outer}>
            <Header />
            <main className={styles.main}>{children}</main>
            {/* <Footer /> */}
          </div>
        </I18nProvider>
      </body>
    </html>
  );
};
