import { Document, createSiteMetadata, viewport } from '@/components/layouts/Document';

import type React from 'react';

export const metadata = createSiteMetadata('ja');

export { viewport };

export default function DefaultLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <Document locale="ja">{children}</Document>;
}
