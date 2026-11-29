import type { MetadataRoute } from 'next';
import { publishedPages } from '@/lib/source';
import { absoluteUrl, guidesPath, locales, localizedPath, projects } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    entries.push({ url: absoluteUrl(localizedPath(locale)), changeFrequency: 'weekly', priority: 1 });
    entries.push({ url: absoluteUrl(guidesPath(locale)), changeFrequency: 'weekly', priority: 0.9 });
    for (const { slug } of projects) {
      entries.push({ url: absoluteUrl(guidesPath(locale, [slug])), changeFrequency: 'weekly', priority: 0.8 });
    }
    for (const page of publishedPages(locale)) {
      entries.push({ url: absoluteUrl(page.url), changeFrequency: 'monthly', priority: 0.6 });
    }
  }
  return entries;
}
