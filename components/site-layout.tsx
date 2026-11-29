import { Languages } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { defineI18nUI } from 'fumadocs-ui/i18n';
import type { BaseLayoutProps, LayoutTab } from 'fumadocs-ui/layouts/shared';
import { Provider } from '@/components/provider';
import { BrandAvatar } from '@/components/brand-avatar';
import { ProjectIcon } from '@/components/project-icon';
import { LocaleSwitchLink, LocaleSwitchText } from '@/components/locale-switch';
import { SidebarSearch } from '@/components/sidebar-search';
import { i18n, publishedPages } from '@/lib/source';
import { absoluteUrl, alternateLocale, copy, guidesPath, localeNames, localizedPath, organization, projects, type Locale } from '@/lib/site';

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

export function pageMetadata(
  locale: Locale,
  path: string,
  alternatePath: string | null,
  title: string,
  description?: string,
  keywords: string[] = [],
): Metadata {
  const canonical = absoluteUrl(path);
  const other = alternateLocale(locale);
  return {
    title: `${title} | ${copy[locale].site}`,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: {
      canonical,
      languages: alternatePath ? {
        [locale]: canonical,
        [other]: absoluteUrl(alternatePath),
        'x-default': locale === 'en-US' ? canonical : absoluteUrl(alternatePath),
      } : { [locale]: canonical },
    },
    openGraph: {
      type: 'website',
      url: canonical,
      siteName: copy[locale].site,
      title,
      description,
      locale: locale === 'zh-CN' ? 'zh_CN' : 'en_US',
      alternateLocale: [locale === 'zh-CN' ? 'en_US' : 'zh_CN'],
    },
    twitter: { card: 'summary', title, description },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
  };
}

/** Language entry for the home navbar, where the label sits at the trailing edge. */
export function LocaleLink({ locale, alternatePath, translated = true }: { locale: Locale; alternatePath: string; translated?: boolean }) {
  const t = copy[locale];
  const other = alternateLocale(locale);
  return (
    <Link
      className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm text-fd-muted-foreground transition-colors hover:text-fd-foreground"
      href={alternatePath}
      lang={other}
      hrefLang={other}
      title={translated ? undefined : t.missingTranslation}
    >
      <Languages aria-hidden="true" size={16} /> {localeNames[other]}
    </Link>
  );
}

/** Home navbar: the project index and the language entry, nothing else. */
export function siteNavigation(locale: Locale, alternatePath: string, translated = true): BaseLayoutProps {
  const t = copy[locale];
  return {
    githubUrl: organization,
    nav: {
      url: localizedPath(locale),
      title: <><BrandAvatar className="size-5" /> {t.site}</>,
    },
    links: [
      ...projects.map((project) => ({
        type: 'main' as const,
        text: t.projects[project.slug].title,
        url: guidesPath(locale, [project.slug]),
        active: 'nested-url' as const,
        icon: <ProjectIcon slug={project.slug} />,
      })),
      {
        type: 'custom' as const,
        secondary: true,
        children: <LocaleLink locale={locale} alternatePath={alternatePath} translated={translated} />,
      },
    ],
  };
}

/** Project switcher rendered as the single dropdown at the top of the reading sidebar. */
export function projectTabs(locale: Locale): LayoutTab[] {
  const t = copy[locale];
  return projects.map((project) => ({
    url: guidesPath(locale, [project.slug]),
    title: t.projects[project.slug].title,
    description: t.projects[project.slug].description,
    icon: <ProjectIcon slug={project.slug} />,
  }));
}

/**
 * Reading sidebar: project dropdown, then search, then the current project's tree.
 * The header keeps search and the language entry, so the sidebar carries no copy of them.
 */
export function docsNavigation(locale: Locale): BaseLayoutProps {
  const t = copy[locale];
  return {
    githubUrl: organization,
    nav: {
      url: localizedPath(locale),
      title: <><BrandAvatar className="size-5" /> {t.site}</>,
    },
    links: [{ type: 'custom' as const, children: <SidebarSearch /> }],
    // The site swaps exactly one alternate locale, so it supplies its own language slot.
    i18n: true,
    slots: {
      // Search lives in the sidebar, so the header does not repeat a trigger.
      searchTrigger: false,
      languageSelect: { root: LocaleSwitchLink, text: LocaleSwitchText },
    },
  };
}

export function SiteHomeLayout({ children, locale, alternatePath }: { children: ReactNode; locale: Locale; alternatePath: string }) {
  return <HomeLayout {...siteNavigation(locale, alternatePath)}>{children}</HomeLayout>;
}
