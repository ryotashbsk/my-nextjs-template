'use client';

import clsx from 'clsx';

import { useAccordionContext } from './context';
import styles from './index.module.scss';

import type { ComponentPropsWithoutRef } from 'react';

/** AccordionContent が受け取る props */
export type AccordionContentProps = ComponentPropsWithoutRef<'div'>;

/**
 * Accordion の展開領域
 *
 * `Accordion.Root` の子として使う
 * 高さアニメーションの対象になる
 */
export const AccordionContent = ({ children, className, ...props }: AccordionContentProps) => {
  const context = useAccordionContext();

  return (
    <div {...props} ref={context?.panelRef} className={clsx(styles.accordionContent, className)}>
      {children}
    </div>
  );
};
