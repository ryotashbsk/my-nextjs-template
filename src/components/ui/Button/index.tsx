import clsx from 'clsx';
import { useRef } from 'react';

import AngleRight from '@/icons/angle-right.svg';

import styles from './index.module.scss';

import type { ReactNode, MouseEvent } from 'react';

type Props = {
  type?: 'button' | 'submit' | 'reset';
  id?: string;
  className?: string;
  href?: string;
  rel?: 'noopener noreferrer' | 'nofollow' | 'noreferrer' | 'noopener';
  variant?: 'primary' | 'secondary' | 'tertiary';
  size?: 's' | 'm' | 'l';
  wide?: boolean;
  centering?: boolean;
  disabled?: boolean;
  icon?: 'angle-right';
  children: ReactNode;
  onClick?: (_e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
};

export const Button = ({
  children,
  type = 'button',
  id,
  className,
  href,
  rel,
  variant = 'primary',
  size,
  wide = false,
  icon = 'angle-right',
  centering = false,
  disabled,
  onClick
}: Props) => {
  const anchorRef = useRef<HTMLAnchorElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  return href ? (
    <a
      ref={anchorRef}
      id={id}
      className={clsx(styles.button, className, styles[`--${variant}`], {
        [styles[`--size-${size}`]]: size,
        [styles['--wide']]: wide,
        [styles['--centering']]: centering
      })}
      href={href}
      rel={rel}
      aria-disabled={disabled}
      onClick={onClick}
    >
      <span>
        {children}
        {icon === 'angle-right' && <AngleRight />}
        <AngleRight />
      </span>
    </a>
  ) : (
    <button
      ref={buttonRef}
      type={type}
      id={id}
      className={clsx(styles.button, className, styles[`--${variant}`], {
        [styles[`--size-${size}`]]: size,
        [styles['--wide']]: wide,
        [styles['--centering']]: centering
      })}
      disabled={disabled}
      onClick={onClick}
    >
      <span>
        {children}
        {icon === 'angle-right' && <AngleRight />}
      </span>
    </button>
  );
};
