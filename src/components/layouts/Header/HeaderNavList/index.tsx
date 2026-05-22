import Link from 'next/dist/client/link';

import { NAV_ITEMS } from '@/constants/header';
import { getLocalizedPathname, type Locale } from '@/utils/i18n';

type HeaderNavListProps = {
  listClassName: string;
  itemClassName: string;
  itemLinkClassName?: string;
  locale: Locale;
};

export const HeaderNavList = ({ listClassName, itemClassName, itemLinkClassName, locale }: HeaderNavListProps) => {
  return (
    <ul className={listClassName}>
      {NAV_ITEMS.map((item) => (
        <li key={item.href} className={itemClassName}>
          <Link
            className={itemLinkClassName}
            href={item.target ? item.href : getLocalizedPathname(item.href, locale)}
            target={item.target}
            rel={item.rel}
          >
            {item.label[locale]}
          </Link>
        </li>
      ))}
    </ul>
  );
};
