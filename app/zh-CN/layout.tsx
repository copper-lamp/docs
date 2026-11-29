import type { ReactNode } from 'react';
import { SiteRoot } from '@/components/site-layout';
import '../global.css';

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteRoot locale="zh-CN">{children}</SiteRoot>;
}
