export const locales = ['en', 'ja'] as const;

export type Locale = (typeof locales)[number];

type LocaleConfig = {
  htmlLang: string;
  ogLocale: string;
  pathnamePrefix: string;
  switcherLabel: string;
};

// locale ごとの出力設定
export const localeConfig: Record<Locale, LocaleConfig> = {
  ja: {
    htmlLang: 'ja',
    ogLocale: 'ja_JP',
    pathnamePrefix: '',
    switcherLabel: 'JP'
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    pathnamePrefix: '/en',
    switcherLabel: 'EN'
  }
};

// デフォルト言語
const defaultLocale: Locale = 'ja';

// locale プレフィックス判定
const isLocalizedPathname = (pathname: string, locale: Locale) => {
  const { pathnamePrefix } = localeConfig[locale];

  return pathname === pathnamePrefix || pathname.startsWith(`${pathnamePrefix}/`);
};

// パス正規化
const normalizePathname = (pathname?: string | null) => {
  // 末尾のスラッシュを削除（ルートパスは '/' のまま）
  const normalizedPathname = pathname?.replace(/\/$/, '');

  return normalizedPathname ? normalizedPathname : '/';
};

// locale 判定
export const getLocaleFromPathname = (pathname?: string | null): Locale => {
  const normalizedPathname = normalizePathname(pathname);

  const locale = locales.find((locale) => locale !== defaultLocale && isLocalizedPathname(normalizedPathname, locale));

  return locale ?? defaultLocale;
};

// 基準パス変換
export const getCanonicalPathname = (pathname?: string | null) => {
  const normalizedPathname = normalizePathname(pathname);
  const locale = getLocaleFromPathname(normalizedPathname);
  const { pathnamePrefix } = localeConfig[locale];

  if (pathnamePrefix === '') {
    return normalizedPathname;
  }

  // normalizedPathname から pathnamePrefix を削除して返す
  const strippedPathname = normalizedPathname.slice(pathnamePrefix.length);

  // 先頭のスラッシュが残るように、strippedPathname が空文字列の場合は '/' を返す
  return strippedPathname === '' ? '/' : strippedPathname;
};

// locale 別URL変換
export const getLocalizedPathname = (pathname: string, locale: Locale) => {
  const canonicalPathname = getCanonicalPathname(pathname);
  const { pathnamePrefix } = localeConfig[locale];

  if (pathnamePrefix === '') {
    return canonicalPathname;
  }

  return canonicalPathname === '/' ? pathnamePrefix : `${pathnamePrefix}${canonicalPathname}`;
};
