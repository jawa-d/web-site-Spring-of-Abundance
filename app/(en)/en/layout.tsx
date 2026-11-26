import { SiteLayout } from '@/components/layout/site-layout';
import { metadataFor } from '@/lib/site';
import type { ReactNode } from 'react';

export const metadata = metadataFor('en');
export default function Layout({ children }: { children: ReactNode }) {
  return <SiteLayout locale="en">{children}</SiteLayout>;
}
