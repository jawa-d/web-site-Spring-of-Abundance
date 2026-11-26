import { SiteLayout } from '@/components/layout/site-layout';
import { metadataFor } from '@/lib/site';
import type { ReactNode } from 'react';

export const metadata = metadataFor('ar');
export default function Layout({ children }: { children: ReactNode }) {
  return <SiteLayout locale="ar">{children}</SiteLayout>;
}
