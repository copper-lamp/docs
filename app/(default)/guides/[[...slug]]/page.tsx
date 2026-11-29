import { GuidePage, guideMetadata, guideParams } from '@/components/site-pages';
import { defaultLocale } from '@/lib/site';

type Props = { params: Promise<{ slug?: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => guideParams(defaultLocale);

export async function generateMetadata({ params }: Props) {
  return guideMetadata(defaultLocale, (await params).slug ?? []);
}

export default async function Page({ params }: Props) {
  return <GuidePage locale={defaultLocale} slug={(await params).slug ?? []} />;
}
