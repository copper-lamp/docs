import { createI18nSearchAPI } from 'fumadocs-core/search/server';
import { i18n, publishedPages } from '@/lib/source';
import { locales } from '@/lib/site';

export const dynamic = 'force-static';

export async function GET() {
  const indexes = (await Promise.all(locales.map(async (locale) =>
    Promise.all(publishedPages(locale).map(async (page) => {
      const { url } = page;
      return {
        title: page.data.title,
        description: page.data.description,
        structuredData: page.data.structuredData,
        locale,
        id: url,
        url,
      };
    })),
  ))).flat();
  return createI18nSearchAPI('advanced', { i18n, indexes }).staticGET();
}
