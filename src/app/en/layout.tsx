import { Document, createSiteMetadata, viewport } from '@/components/layouts/Document';

import type React from 'react';

export const metadata = createSiteMetadata('en');

export { viewport };

export default function JapaneseLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <Document locale="en">{children}</Document>;
}
