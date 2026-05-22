'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { SITE_TITLE } from '@/constants/setting';
import { useLocale } from '@/contexts/I18nContext';
import { getCanonicalPathname } from '@/utils/i18n';

import { HeaderModal } from './HeaderModal';
import { HeaderNavList } from './HeaderNavList';
import styles from './index.module.scss';

import type { Locale } from '@/utils/i18n';

const HEADER_CONTENT: Record<
  Locale,
  {
    navLabel: string;
  }
> = {
  en: {
    navLabel: 'Global navigation'
  },
  ja: {
    navLabel: 'グローバルナビゲーション'
  }
};

export const Header = () => {
  const locale = useLocale();
  const { navLabel } = HEADER_CONTENT[locale];

  const pathname = usePathname();
  const canonicalPathname = getCanonicalPathname(pathname);
  const isHome = canonicalPathname === '/';

  return (
    <>
      <header className={styles.header}>
        {isHome ? (
          <h1 className={styles.headerLogo}>
            <Link className={styles.headerLogoSiteName} href="/">
              {SITE_TITLE}
            </Link>
          </h1>
        ) : (
          <div className={styles.headerLogo}>
            <Link className={styles.headerLogoSiteName} href="/">
              {SITE_TITLE}
            </Link>
          </div>
        )}

        <nav className={styles.headerNav} aria-label={navLabel}>
          <HeaderNavList
            listClassName={styles.headerNavList}
            itemClassName={styles.headerNavItem}
            itemLinkClassName={styles.headerNavItemLink}
            locale={locale}
          />
        </nav>
        <HeaderModal />
      </header>
    </>
  );
};
