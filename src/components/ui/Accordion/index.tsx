'use client';

import { AccordionContent } from './AccordionContent';
import { AccordionRoot } from './AccordionRoot';
import { AccordionSummary } from './AccordionSummary';

/**
 * Compound component 形式の Accordion
 *
 * @example
 * ```tsx
 * <Accordion.Root>
 *   <Accordion.Summary>Title</Accordion.Summary>
 *   <Accordion.Content>Content</Accordion.Content>
 * </Accordion.Root>
 * ```
 */
export const Accordion = {
  Root: AccordionRoot,
  Summary: AccordionSummary,
  Content: AccordionContent
} as const;
