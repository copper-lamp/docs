import { GuidePage, guideMetadata, guideParams } from '@/components/site-pages';

const locale = 'zh-CN';
type Props = { params: Promise<{ slug?: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => guideParams(locale);

export async function generateMetadata({ params }: Props) {
  return guideMetadata(locale, (await params).slug ?? []);
}

export default async function Page({ params }: Props) {
  return <GuidePage locale={locale} slug={(await params).slug ?? []} />;
}
