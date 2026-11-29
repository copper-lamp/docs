import { defineI18n } from 'fumadocs-core/i18n';
import { loader } from 'fumadocs-core/source';
import type { Folder, Node, Root } from 'fumadocs-core/page-tree';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { defineDocs } from 'fumadocs-mdx/macro';
import { defaultLocale, guidesPath, locales, projects, type Locale } from './site';

export const i18n = defineI18n({
  defaultLanguage: defaultLocale,
  languages: [...locales],
  parser: 'none',
  hideLocale: 'default-locale',
  fallbackLanguage: null,
});

const docs = defineDocs({
  dir: 'content/docs',
  docs: { schema: pageSchema },
  meta: { schema: metaSchema },
});

const content = docs.toFumadocsSource();
for (const file of content.files) {
  const [locale, project, ...rest] = file.path.split('/');
  if (!locales.some((value) => value === locale) || !projects.some(({ slug }) => slug === project) || rest.length === 0) {
    throw new Error(`Expected a registered locale and project in content path: ${file.path}`);
  }
  if (!rest.slice(0, -1).every((part) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(part)) ||
      !/^(?:meta\.json|[a-z0-9]+(?:-[a-z0-9]+)*\.mdx?)$/.test(rest.at(-1)!)) {
    throw new Error(`Use lowercase kebab-case paths for guides: ${file.path}`);
  }
  if (rest.length === 1 && /^index\.mdx?$/.test(rest[0])) {
    throw new Error(`The project landing page is generated; place the guide below it: ${file.path}`);
  }
}

// Keep the locale on each file, not in the virtual path used by relative links.
const localizedContent: typeof content = {
  ...content,
  files: content.files.map((file) => {
    const [locale, ...parts] = file.path.split('/');
    return { ...file, locale, path: parts.join('/') };
  }),
};

export const source = loader(localizedContent, {
  baseUrl: '/guides', i18n,
  url: (slugs, locale) => guidesPath(locale === 'zh-CN' ? locale : defaultLocale, slugs),
});

export function publishedPages(locale: Locale) {
  return source.getPages(locale).filter((page) =>
    page.slugs.length > 1 && projects.some(({ slug }) => slug === page.slugs[0]),
  );
}

function hasPageUnder(node: Node, prefix: string): boolean {
  if (node.type === 'page') return node.url.startsWith(prefix);
  if (node.type === 'folder') return node.children.some((child) => hasPageUnder(child, prefix));
  return false;
}

// The sidebar shows one project at a time; the Docs menu in the header switches projects.
export function projectTree(locale: Locale, project: string, name: string): Root {
  const prefix = guidesPath(locale, [project]);
  const folder = source.getPageTree(locale).children.find(
    (node): node is Folder => node.type === 'folder' && hasPageUnder(node, prefix),
  );
  return { name, children: folder ? folder.children : [] };
}
