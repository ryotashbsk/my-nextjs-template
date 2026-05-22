'use client';

import clsx from 'clsx';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState, type KeyboardEvent, type TransitionEvent } from 'react';

import { useLocale } from '@/contexts/I18nContext';

import styles from './index.module.scss';
import { HeaderNavList } from '../HeaderNavList';

import type { Locale } from '@/utils/i18n';

const MODAL_CONTENT: Record<
  Locale,
  {
    modalLabel: string;
    modalToggleLabelOpen: string;
    modalToggleLabelClose: string;
  }
> = {
  en: {
    modalLabel: 'Menu dialog',
    modalToggleLabelOpen: 'Open menu',
    modalToggleLabelClose: 'Close menu'
  },
  ja: {
    modalLabel: 'メニューダイアログ',
    modalToggleLabelOpen: 'メニューを開く',
    modalToggleLabelClose: 'メニューを閉じる'
  }
};

const focusElement = (element: HTMLElement | null, enabled = true) => {
  if (!element || !enabled) return;

  try {
    element.focus({ preventScroll: true });
  } catch {
    element.focus();
  }
};

export const HeaderModal = () => {
  const pathname = usePathname();
  const [modalState, setModalState] = useState<'closed' | 'open' | 'closing' | 'navigating'>('closed');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const lastInteractionWasKeyboardRef = useRef(false);
  const previousPathnameRef = useRef(pathname);
  const shouldRestoreFocusRef = useRef(true);
  const dialogId = useId();

  const locale = useLocale();
  const { modalLabel, modalToggleLabelOpen, modalToggleLabelClose } = MODAL_CONTENT[locale];

  const isOpen = modalState === 'open' || modalState === 'navigating';
  const isClosing = modalState === 'closing';
  const isNavigating = modalState === 'navigating';

  useEffect(() => {
    const handleKeyDown = () => {
      lastInteractionWasKeyboardRef.current = true;
    };

    const handlePointerDown = () => {
      lastInteractionWasKeyboardRef.current = false;
    };

    document.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('pointerdown', handlePointerDown, true);

    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('pointerdown', handlePointerDown, true);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (modalState === 'open' || modalState === 'navigating') {
      if (!dialog.open) dialog.show();
      if (modalState === 'open') {
        focusElement(dialog, lastInteractionWasKeyboardRef.current);
      }
      return;
    }

    if (modalState === 'closed' && dialog.open) {
      dialog.close();
    }
  }, [modalState]);

  useEffect(() => {
    const mainElement = document.querySelector<HTMLElement>('main');
    const footerElement = document.querySelector<HTMLElement>('footer');
    const targets = [mainElement, footerElement].filter(Boolean) as Array<HTMLElement>;

    if (!targets.length) return;

    const applyInert = () => targets.forEach((target) => target.setAttribute('inert', ''));
    const removeInert = () => targets.forEach((target) => target.removeAttribute('inert'));

    if (isOpen || isClosing || isNavigating) {
      applyInert();
      return removeInert;
    }

    removeInert();
  }, [isClosing, isNavigating, isOpen]);

  useEffect(() => {
    if (pathname === previousPathnameRef.current) return;

    previousPathnameRef.current = pathname;

    if (!isNavigating) return;

    shouldRestoreFocusRef.current = false;
    dialogRef.current?.close();
  }, [isNavigating, pathname]);

  useEffect(() => {
    const dialog = dialogRef.current;

    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  const requestCloseModal = () => {
    const dialog = dialogRef.current;

    if (!dialog?.open) {
      setModalState('closed');
      return;
    }

    setModalState('closing');
  };

  const handleToggleModal = () => {
    if (isNavigating) return;

    if (modalState === 'open') {
      requestCloseModal();
      return;
    }

    setModalState('open');
  };

  const handleCloseModal = () => {
    const shouldRestoreFocus = shouldRestoreFocusRef.current;

    shouldRestoreFocusRef.current = true;
    setModalState('closed');

    focusElement(toggleButtonRef.current, lastInteractionWasKeyboardRef.current && shouldRestoreFocus);
  };

  const handleEscapeKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (modalState === 'closed' || isNavigating) return;

    if (event.key !== 'Escape') return;

    event.preventDefault();
    requestCloseModal();
  };

  const handleModalTransitionEnd = (event: TransitionEvent<HTMLDialogElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.propertyName !== 'opacity') return;
    if (isOpen || !isClosing) return;

    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  };

  return (
    <>
      <button
        type="button"
        ref={toggleButtonRef}
        className={styles.headerModalToggle}
        aria-label={isOpen ? modalToggleLabelClose : modalToggleLabelOpen}
        aria-expanded={isOpen}
        aria-controls={dialogId}
        aria-haspopup="dialog"
        onClick={handleToggleModal}
        onKeyDown={handleEscapeKeyDown}
      >
        <span className={styles.headerModalToggleBar}></span>
        <span className={styles.headerModalToggleBar}></span>
      </button>
      <dialog
        id={dialogId}
        ref={dialogRef}
        className={clsx(styles.headerModal, isClosing && styles['--closing'], isNavigating && styles['--navigating'])}
        aria-label={modalLabel}
        onClose={handleCloseModal}
        onKeyDown={handleEscapeKeyDown}
        onTransitionEnd={handleModalTransitionEnd}
        tabIndex={-1}
      >
        <div className="focus-escape" tabIndex={-1}></div>
        <div className={styles.headerModalContent}>
          <nav className={styles.headerModalNav}>
            <HeaderNavList
              listClassName={styles.headerModalNavList}
              itemClassName={styles.headerModalNavItem}
              itemLinkClassName={styles.headerModalNavItemLink}
              locale={locale}
            />
          </nav>
        </div>
      </dialog>
    </>
  );
};
