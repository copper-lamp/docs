import { IndexPage } from '@/components/site-pages';
import { pageMetadata } from '@/components/site-layout';
import { copy } from '@/lib/site';

const locale = 'zh-CN';
export const metadata = pageMetadata(locale, '/zh-CN/', '/', copy[locale].home, copy[locale].intro);

export default function Page() {
  return <IndexPage locale={locale} />;
}
