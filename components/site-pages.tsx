import { BookOpen } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/notebook/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import type { Folder } from 'fumadocs-core/page-tree';
import { getMDXComponents } from '@/components/mdx';
import { ProjectIndex, RepositoryLink } from '@/components/project-index';
import { pageMetadata, SiteHomeLayout, siteNavigation } from '@/components/site-layout';
import { publishedPages, source } from '@/lib/source';
import { alternateLocale, copy, guidesPath, localizedPath, projects, type Locale } from '@/lib/site';

export function IndexPage({ locale, docs = false }: { locale: Locale; docs?: boolean }) {
  const t = copy[locale];
  const other = alternateLocale(locale);
  return (
    <SiteHomeLayout locale={locale} alternatePath={docs ? guidesPath(other) : localizedPath(other)}>
      <div className="site-index">
        <header className="index-heading">
          <h1>{docs ? t.guides : t.site}</h1>
          <p>{docs ? t.indexIntro : t.intro}</p>
        </header>
        <section aria-label={t.home}>
          {!docs && <h2>{t.home}</h2>}
          <ProjectIndex locale={locale} />
        </section>
      </div>
    </SiteHomeLayout>
  );
}

export function guideParams(locale: Locale) {
  return [
    { slug: [] },
    ...projects.map(({ slug }) => ({ slug: [slug] })),
    ...publishedPages(locale).map(({ slugs }) => ({ slug: slugs })),
  ];
}

function resolveGuide(locale: Locale, slug: string[]) {
  const project = projects.find((item) => item.slug === slug[0]);
  if (!project) notFound();
  const page = slug.length > 1 ? source.getPage(slug, { language: locale }) : undefined;
  if (slug.length > 1 && !page) notFound();
  const other = alternateLocale(locale);
  const translated = !page || Boolean(source.getPage(slug, { language: other }));
  const alternatePath = guidesPath(other, translated ? slug : [project.slug]);
  return { project, page, alternatePath, translated };
}

export function guideMetadata(locale: Locale, slug: string[]) {
  const t = copy[locale];
  if (!slug.length) return pageMetadata(locale, guidesPath(locale), guidesPath(alternateLocale(locale)), t.guides, t.indexIntro);
  const { project, page, alternatePath, translated } = resolveGuide(locale, slug);
  const details = t.projects[project.slug];
  return pageMetadata(locale, guidesPath(locale, slug), translated ? alternatePath : null, page?.data.title ?? details.title, page?.data.description ?? details.description);
}

export function GuidePage({ locale, slug }: { locale: Locale; slug: string[] }) {
  if (!slug.length) return <IndexPage locale={locale} docs />;

  const { project, page, alternatePath, translated } = resolveGuide(locale, slug);
  const t = copy[locale];
  const title = t.projects[project.slug].title;
  const root = source.getPageTree(locale);
  const folder = root.children.find((node): node is Folder => node.type === 'folder' && node.$ref?.folder === project.slug);
  const projectUrl = guidesPath(locale, [project.slug]);
  const guides = publishedPages(locale).filter((item) => item.slugs[0] === project.slug);
  const tree = {
    ...root,
    name: title,
    children: [{ type: 'page' as const, name: title, url: projectUrl }, ...(folder?.children ?? [])],
  };
  const Body = page?.data.body;

  return (
    <DocsLayout {...siteNavigation(locale, alternatePath, translated)} nav={{ ...siteNavigation(locale, alternatePath, translated).nav, mode: 'top' }} tree={tree} tabs={false}>
      <DocsPage toc={page?.data.toc} full={page?.data.full}>
        <DocsTitle>{page?.data.title ?? title}</DocsTitle>
        <DocsDescription>{page?.data.description ?? t.projects[project.slug].description}</DocsDescription>
        <DocsBody>
          {Body && page ? <Body components={getMDXComponents({ a: createRelativeLink(source, page) })} /> : (
            <>
              <RepositoryLink project={project} locale={locale} />
              {guides.length === 0 ? (
                <div className="guide-empty not-prose"><BookOpen aria-hidden="true" size={21} /> <p>{t.empty}</p></div>
              ) : (
                <ul>{guides.map((guide) => <li key={guide.url}><Link href={guide.url}>{guide.data.title}</Link></li>)}</ul>
              )}
            </>
          )}
        </DocsBody>
      </DocsPage>
    </DocsLayout>
  );
}
