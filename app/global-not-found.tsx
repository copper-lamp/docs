import Link from 'next/link';
import { copy, defaultLocale } from '@/lib/site';
import './global.css';

export const metadata = { title: 'Page not found | CopperGolem Docs' };

export default function NotFound() {
  const t = copy[defaultLocale];
  return (
    <html lang={defaultLocale}>
      <body>
        <main className="site-index">
          <h1 className="text-3xl font-semibold">{t.notFound}</h1>
          <p className="mt-5"><Link href="/" className="repository-link">{t.back}</Link></p>
          <p className="mt-2"><Link href="/zh-CN/" lang="zh-CN" className="repository-link">{copy['zh-CN'].back}</Link></p>
        </main>
      </body>
    </html>
  );
}
