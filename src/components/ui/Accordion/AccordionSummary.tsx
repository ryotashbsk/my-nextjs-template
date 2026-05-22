'use client';

import clsx from 'clsx';

import { useAccordionContext } from './context';
import styles from './index.module.scss';

import type { ComponentPropsWithoutRef, MouseEvent } from 'react';

/** AccordionSummary が受け取る props */
export type AccordionSummaryProps = ComponentPropsWithoutRef<'summary'>;

/**
 * Accordion のトリガー要素
 *
 * `Accordion.Root` の子として使う
 * クリックで開閉状態を切り替える
 */
export const AccordionSummary = ({ children, onClick, ...props }: AccordionSummaryProps) => {
  const context = useAccordionContext();

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    onClick?.(event);

    if (event.defaultPrevented) {
      return;
    }

    if (!context) {
      return;
    }

    event.preventDefault();
    context.toggle();
  };

  return (
    <summary {...props} className={clsx(styles.accordionSummary, props.className)} onClick={handleClick}>
      {children}
    </summary>
  );
};
