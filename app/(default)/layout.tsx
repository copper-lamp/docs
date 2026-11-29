import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SiteRoot } from '@/components/site-layout';
import { brandAvatar, defaultLocale } from '@/lib/site';
import '../global.css';

export const metadata: Metadata = {
  icons: { icon: [{ url: brandAvatar, type: 'image/png' }] },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteRoot locale={defaultLocale}>{children}</SiteRoot>;
}
