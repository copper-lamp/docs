import type { ReactNode } from 'react';
import { SiteRoot } from '@/components/site-layout';
import { defaultLocale } from '@/lib/site';
import '../global.css';

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteRoot locale={defaultLocale}>{children}</SiteRoot>;
}
