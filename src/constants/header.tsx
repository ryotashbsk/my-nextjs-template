import type { Locale } from '@/utils/i18n';
import type { ComponentPropsWithoutRef } from 'react';

export type HeaderLinkTarget = ComponentPropsWithoutRef<'a'>['target'];
export type HeaderLinkRel = ComponentPropsWithoutRef<'a'>['rel'];

type NavItem = {
  href: string;
  label: Record<Locale, string>;
  target?: HeaderLinkTarget;
  rel?: HeaderLinkRel;
};

export const NAV_ITEMS: Array<NavItem> = [
  {
    href: '/about',
    label: { ja: 'About', en: 'About' }
  }
];
