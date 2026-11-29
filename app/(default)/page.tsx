import { IndexPage } from '@/components/site-pages';
import { pageMetadata } from '@/components/site-layout';
import { homeKeywords } from '@/lib/seo';
import { copy, defaultLocale } from '@/lib/site';

export const metadata = pageMetadata(
  defaultLocale,
  '/',
  '/zh-CN/',
  copy[defaultLocale].home,
  copy[defaultLocale].intro,
  homeKeywords(defaultLocale),
);

export default function Page() {
  return <IndexPage locale={defaultLocale} />;
}
