import { absoluteUrl, copy, guidesPath, localizedPath, organization, type Locale } from './site';

// Search terms are metadata only: page titles and URLs stay unchanged.
const sharedKeywords: Record<Locale, string[]> = {
  'en-US': ['CopperLamp', 'CopperGolem Launcher', 'Minecraft Bedrock launcher', 'Minecraft: Bedrock Edition'],
  'zh-CN': ['铜灯', '铜傀儡启动器', '我的世界基岩版', '基岩版启动器'],
};

const projectKeywords: Record<'launcher' | 'bepack', Record<Locale, string[]>> = {
  launcher: {
    'en-US': [
      'Minecraft Bedrock Edition launcher', 'download Minecraft Bedrock Edition', 'install Minecraft Bedrock',
      'Minecraft Bedrock download', 'Bedrock version manager', 'modded Bedrock launcher',
    ],
    'zh-CN': [
      '国际基岩版下载', '我的世界基岩版下载', '基岩版下载安装', '我的世界国际版下载',
      'Minecraft 基岩版', '基岩版版本管理', '基岩版整合包启动器',
    ],
  },
  bepack: {
    'en-US': ['Bepack', 'Minecraft Bedrock modpack format', 'share Bedrock modpacks', 'Bedrock modpack'],
    'zh-CN': ['Bepack', '基岩版整合包', '我的世界整合包格式', '整合包分享'],
  },
};

const groupKeywords: Record<string, Record<Locale, string[]>> = {
  'getting-started': {
    'en-US': ['download', 'install', 'first launch', 'quick start', 'system requirements'],
    'zh-CN': ['下载', '安装', '国际基岩版下载', '首次启动', '快速上手', '系统要求'],
  },
  account: {
    'en-US': ['Microsoft account', 'Xbox sign in', 'entitlement', 'switch account'],
    'zh-CN': ['微软账号', 'Xbox 登录', '正版验证', '切换账号'],
  },
  games: {
    'en-US': ['game version', 'install version', 'instance', 'launch game'],
    'zh-CN': ['游戏版本', '版本下载', '实例管理', '启动游戏'],
  },
  content: {
    'en-US': ['mods', 'modpack', 'resource pack', 'shader', 'content install'],
    'zh-CN': ['模组', '整合包', '资源包', '光影', '内容安装'],
  },
  modules: {
    'en-US': ['modules', 'appearance', 'theme', 'layout'],
    'zh-CN': ['模块', '外观', '主题', '布局'],
  },
  settings: {
    'en-US': ['settings', 'proxy', 'updates', 'storage'],
    'zh-CN': ['设置', '代理', '更新', '存储'],
  },
  troubleshooting: {
    'en-US': ['troubleshooting', 'launcher will not start', 'crash', 'antivirus', 'white screen'],
    'zh-CN': ['故障排查', '无法启动', '闪退', '杀毒软件', '白屏'],
  },
  reference: {
    'en-US': ['reference', 'shortcuts', 'data directory', 'logs', 'support'],
    'zh-CN': ['参考', '快捷键', '数据目录', '日志', '获取帮助'],
  },
};

export function homeKeywords(locale: Locale): string[] {
  return [...sharedKeywords[locale], ...projectKeywords.launcher[locale], ...projectKeywords.bepack[locale]];
}

export function projectKeywordsFor(locale: Locale, project: string): string[] {
  const known = projectKeywords[project as keyof typeof projectKeywords];
  return [...sharedKeywords[locale], ...(known?.[locale] ?? [])];
}

export function guideKeywords(locale: Locale, slugs: string[], title?: string): string[] {
  const [project, group] = slugs;
  const keywords = [
    ...projectKeywordsFor(locale, project),
    ...(group ? groupKeywords[group]?.[locale] ?? [] : []),
  ];
  if (title) keywords.push(title);
  return [...new Set(keywords)];
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: localeName('zh-CN'),
    alternateName: 'CopperLamp',
    url: organization,
    logo: absoluteUrl('/brand/organization-avatar.png'),
    sameAs: [organization],
  };
}

export function websiteJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: copy[locale].site,
    url: absoluteUrl(localizedPath(locale)),
    inLanguage: locale,
    publisher: { '@type': 'Organization', name: 'CopperLamp', url: organization },
  };
}

export function projectJsonLd(locale: Locale, project: 'launcher' | 'bepack') {
  const details = copy[locale].projects[project];
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: details.title,
    description: details.description,
    applicationCategory: 'GameApplication',
    operatingSystem: 'Windows',
    url: absoluteUrl(guidesPath(locale, [project])),
    inLanguage: locale,
    publisher: { '@type': 'Organization', name: 'CopperLamp', url: organization },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleJsonLd(locale: Locale, options: { title: string; description: string; path: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: options.title,
    description: options.description,
    inLanguage: locale,
    mainEntityOfPage: absoluteUrl(options.path),
    isPartOf: { '@type': 'WebSite', name: copy[locale].site, url: absoluteUrl(localizedPath(locale)) },
  };
}

function localeName(locale: Locale) {
  return locale === 'zh-CN' ? '铜灯' : 'CopperLamp';
}
