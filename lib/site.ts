export const locales = ['en-US', 'zh-CN'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en-US';
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export const siteOrigin = 'https://copper-lamp.github.io';
export const organization = 'https://github.com/copper-lamp';

// Self-hosted so the icon has a real alpha channel; brand art must stay transparent.
export const brandAvatar = `${basePath}/brand/organization-avatar.png`;

export const projectIcons: Record<'launcher' | 'bepack', string | null> = {
  launcher: 'https://pic1.imgdb.cn/i/03560NzoejzFTgmI6uZlha.png',
  bepack: null,
};

export const projects = [
  { slug: 'launcher', repository: `${organization}/CopperGolemLauncher` },
  { slug: 'bepack' },
] as const;
export type Project = (typeof projects)[number];

export const localeNames = { 'en-US': 'English', 'zh-CN': '简体中文' } as const;

export function localizedPath(locale: Locale, path = '/') {
  return `${locale === defaultLocale ? '' : `/${locale}`}${path}`;
}

export function guidesPath(locale: Locale, slugs: string[] = []) {
  return localizedPath(locale, `/guides/${slugs.length ? `${slugs.map(encodeURIComponent).join('/')}/` : ''}`);
}

export function alternateLocale(locale: Locale): Locale {
  return locale === defaultLocale ? 'zh-CN' : defaultLocale;
}

export function absoluteUrl(path: string) {
  return `${siteOrigin}${basePath}${path}`;
}

export const copy = {
  'en-US': {
    site: 'CopperLamp Docs', home: 'Projects', docs: 'Docs', github: 'GitHub organization',
    intro: 'User guides for projects from the CopperLamp organization.',
    indexIntro: 'Choose a project to browse its user guides.',
    empty: 'No guides have been published for this project yet.',
    searchEmpty: 'No guides have been published in this language yet.',
    searchError: 'Search could not load. Close the dialog and try again.',
    allProjects: 'All projects', guides: 'User guides', repository: 'Repository',
    missingTranslation: 'Available in English only',
    notFound: 'Page not found', back: 'Back to projects',
    projects: {
      launcher: { title: 'CopperGolem Launcher', description: 'A modular launcher for Minecraft: Bedrock Edition.' },
      bepack: { title: 'Bepack', description: 'A format for sharing Minecraft: Bedrock Edition modpacks.' },
    },
  },
  'zh-CN': {
    site: '铜灯文档', home: '项目', docs: '文档', github: 'GitHub 组织',
    intro: '铜灯组织各项目的用户指南。',
    indexIntro: '选择项目，查看对应的用户指南。',
    empty: '该项目暂未发布用户指南。',
    searchEmpty: '此语言下暂未发布用户指南。',
    searchError: '搜索加载失败，请关闭后重试。',
    allProjects: '所有项目', guides: '用户指南', repository: '项目仓库',
    missingTranslation: '仅有简体中文版',
    notFound: '找不到页面', back: '返回项目索引',
    projects: {
      launcher: { title: '铜傀儡启动器', description: '面向 Minecraft 基岩版的模块化启动器。' },
      bepack: { title: 'Bepack', description: '用于共享 Minecraft 基岩版整合包的文件格式。' },
    },
  },
} as const;
