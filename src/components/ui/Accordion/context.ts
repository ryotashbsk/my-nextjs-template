'use client';

import { createContext, useContext } from 'react';

import type { RefObject } from 'react';

export type AccordionContextValue = {
  panelRef: RefObject<HTMLDivElement | null>;
  toggle: () => void;
};

export const AccordionContext = createContext<AccordionContextValue | null>(null);

export const useAccordionContext = () => useContext(AccordionContext);
