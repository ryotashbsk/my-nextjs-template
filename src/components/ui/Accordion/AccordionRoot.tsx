'use client';

import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

import { AccordionContext } from './context';

import type { ComponentPropsWithoutRef, ReactNode, RefObject } from 'react';

/**
 * Accordion のルート要素
 *
 * `defaultOpen` を使う uncontrolled と `open` / `onOpenChange` を使う controlled に対応する
 *
 * @example
 * ```tsx
 * <Accordion.Root defaultOpen>
 *   <Accordion.Summary>Title</Accordion.Summary>
 *   <Accordion.Content>Content</Accordion.Content>
 * </Accordion.Root>
 * ```
 *
 * @example
 * ```tsx
 * const [open, setOpen] = useState(false);
 *
 * <Accordion.Root open={open} onOpenChange={setOpen}>
 *   <Accordion.Summary>Title</Accordion.Summary>
 *   <Accordion.Content>Content</Accordion.Content>
 * </Accordion.Root>
 * ```
 */
export type AccordionRootProps = Omit<ComponentPropsWithoutRef<'details'>, 'open' | 'onToggle'> & {
  /** Accordion の子要素 */
  children: ReactNode;
  /** controlled な開閉状態 */
  open?: boolean;
  /** uncontrolled での初期開閉状態 */
  defaultOpen?: boolean;
  /** 開閉状態の変更要求を通知するコールバック */
  onOpenChange?: (open: boolean) => void;
};

const nextFrame = (callback: () => void) => {
  requestAnimationFrame(() => {
    requestAnimationFrame(callback);
  });
};

const setDetailsOpen = (details: HTMLDetailsElement, open: boolean) => {
  if (open) {
    details.setAttribute('open', '');
    return;
  }

  details.removeAttribute('open');
};

const resetPanel = (panel: HTMLDivElement) => {
  panel.inert = false;
  panel.style.blockSize = '';
};

const startExpandTransition = (details: HTMLDetailsElement, panel: HTMLDivElement, panelRef: RefObject<HTMLDivElement | null>) => {
  panel.inert = false;
  setDetailsOpen(details, true);
  panel.style.blockSize = '0';

  nextFrame(() => {
    const currentPanel = panelRef.current;

    if (!currentPanel) {
      return;
    }

    currentPanel.style.blockSize = `${currentPanel.scrollHeight}px`;
  });
};

const startCollapseTransition = (panel: HTMLDivElement, panelRef: RefObject<HTMLDivElement | null>) => {
  panel.inert = true;
  panel.style.blockSize = `${panel.scrollHeight}px`;

  nextFrame(() => {
    const currentPanel = panelRef.current;

    if (!currentPanel) {
      return;
    }

    currentPanel.style.blockSize = '0';
  });
};

const finishTransition = (details: HTMLDetailsElement, panel: HTMLDivElement, open: boolean) => {
  if (!open) {
    setDetailsOpen(details, false);
  }

  resetPanel(panel);
};

/**
 * `<details>` をベースにした Accordion の状態管理と開閉アニメーションを担う
 */
export const AccordionRoot = ({
  children,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  ...props
}: AccordionRootProps) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const detailsRef = useRef<HTMLDetailsElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const isTransitioningRef = useRef(false);
  const isInitializedRef = useRef(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;
  const desiredOpenRef = useRef(isOpen);

  const setDetailsRef = useCallback((element: HTMLDetailsElement | null) => {
    detailsRef.current = element;

    if (element) {
      element.open = desiredOpenRef.current;
    }
  }, []);

  const syncOpenStateRef = useRef<((nextOpen: boolean) => void) | null>(null);

  const syncOpenState = useCallback(
    (nextOpen: boolean) => {
      const details = detailsRef.current;
      const panel = panelRef.current;

      if (!details || !panel) {
        return;
      }

      if (details.open === nextOpen && !isTransitioningRef.current) {
        resetPanel(panel);
        return;
      }

      if (prefersReducedMotion) {
        setDetailsOpen(details, nextOpen);
        resetPanel(panel);
        return;
      }

      if (isTransitioningRef.current) {
        return;
      }

      isTransitioningRef.current = true;
      if (nextOpen) {
        startExpandTransition(details, panel, panelRef);
      } else {
        startCollapseTransition(panel, panelRef);
      }

      const handleTransitionEnd = (event: TransitionEvent) => {
        if (event.target !== panel) {
          return;
        }

        finishTransition(details, panel, nextOpen);
        isTransitioningRef.current = false;
        panel.removeEventListener('transitionend', handleTransitionEnd);

        if (details.open !== desiredOpenRef.current) {
          syncOpenStateRef.current?.(desiredOpenRef.current);
        }
      };

      panel.addEventListener('transitionend', handleTransitionEnd);
    },
    [prefersReducedMotion]
  );

  useLayoutEffect(() => {
    desiredOpenRef.current = isOpen;
    syncOpenStateRef.current = syncOpenState;

    if (!isInitializedRef.current) {
      isInitializedRef.current = true;
      return;
    }

    syncOpenState(isOpen);
  }, [isOpen, syncOpenState]);

  const requestOpenChange = useCallback(
    (nextOpen: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(nextOpen);
      }

      onOpenChange?.(nextOpen);
    },
    [isControlled, onOpenChange]
  );

  const toggle = useCallback(() => {
    requestOpenChange(!desiredOpenRef.current);
  }, [requestOpenChange]);

  const contextValue = useMemo(
    () => ({
      panelRef,
      toggle
    }),
    [toggle]
  );

  return (
    <AccordionContext.Provider value={contextValue}>
      <details {...props} ref={setDetailsRef}>
        {children}
      </details>
    </AccordionContext.Provider>
  );
};
