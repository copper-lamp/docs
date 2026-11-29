import { BookOpen, Languages } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { defineI18nUI } from 'fumadocs-ui/i18n';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { Provider } from '@/components/provider';
import { BrandAvatar } from '@/components/brand-avatar';
import { ProjectIcon } from '@/components/project-icon';
import { i18n, publishedPages } from '@/lib/source';
import { absoluteUrl, alternateLocale, copy, guidesPath, localizedPath, organization, projects, type Locale } from '@/lib/site';

const ui = defineI18nUI(i18n, {
  'en-US': { displayName: 'English' },
  'zh-CN': {
    displayName: '简体中文',
    'Search(search trigger)': '搜索',
    'Search(search dialog)': '搜索指南',
    'Open Search(search trigger)(aria-label)': '打开搜索',
    'Close Search(search dialog)(aria-label)': '关闭搜索',
    'No results found(search dialog)': '没有匹配的结果',
    'Search failed(search dialog)': '搜索加载失败',
    'On this page(table of contents)': '本页目录',
    'No Headings(table of contents)': '无标题',
    'Previous Page(pagination)': '上一篇',
    'Next Page(pagination)': '下一篇',
    'Open Sidebar(sidebar)(aria-label)': '打开侧栏',
    'Close Sidebar(sidebar)(aria-label)': '关闭侧栏',
    'Light(theme switcher)(aria-label)': '浅色',
    'Dark(theme switcher)(aria-label)': '深色',
    'System(theme switcher)(aria-label)': '跟随系统',
  },
});

export function SiteRoot({ children, locale }: { children: ReactNode; locale: Locale }) {
  const translations = ui.provider(locale);
  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <Provider i18n={{ ...translations, locales: [] }} searchable={publishedPages(locale).length > 0}>
          {children}
        </Provider>
      </body>
    </html>
  );
}

export function pageMetadata(locale: Locale, path: string, alternatePath: string | null, title: string, description?: string): Metadata {
  const canonical = absoluteUrl(path);
  const other = alternateLocale(locale);
  return {
    title: `${title} | ${copy[locale].site}`,
    description,
    alternates: {
      canonical,
      languages: alternatePath ? {
        [locale]: canonical,
        [other]: absoluteUrl(alternatePath),
        'x-default': locale === 'en-US' ? canonical : absoluteUrl(alternatePath),
      } : { [locale]: canonical },
    },
  };
}

const localeNames = { 'en-US': 'English', 'zh-CN': '简体中文' } as const;

export function siteNavigation(locale: Locale, alternatePath: string, translated = true, withMenu = true): BaseLayoutProps {
  const t = copy[locale];
  const other = alternateLocale(locale);
  return {
    githubUrl: organization,
    nav: {
      url: localizedPath(locale),
      title: <><BrandAvatar className="size-5" /> {t.site}</>,
    },
    links: [
      ...(withMenu
        ? [{
            type: 'menu' as const, text: t.docs, url: guidesPath(locale), active: 'nested-url' as const, icon: <BookOpen />,
            items: projects.map((project) => ({
              text: t.projects[project.slug].title,
              description: t.projects[project.slug].description,
              url: guidesPath(locale, [project.slug]),
              active: 'nested-url' as const,
              icon: <ProjectIcon slug={project.slug} />,
            })),
          }]
        : []),
      {
        type: 'custom', secondary: true,
        children: (
          <Link
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm text-fd-muted-foreground transition-colors hover:text-fd-foreground"
            href={alternatePath}
            lang={other}
            hrefLang={other}
          >
            <Languages aria-hidden="true" size={16} /> {localeNames[other]}
            {!translated && <span className="text-xs text-fd-muted-foreground" lang={locale}>({t.missingTranslation})</span>}
          </Link>
        ),
      },
    ],
  };
}

export function SiteHomeLayout({ children, locale, alternatePath }: { children: ReactNode; locale: Locale; alternatePath: string }) {
  return <HomeLayout {...siteNavigation(locale, alternatePath)}>{children}</HomeLayout>;
}
