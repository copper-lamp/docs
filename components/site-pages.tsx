import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DocsLayout } from 'fumadocs-ui/layouts/glass';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/glass/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import type { Root } from 'fumadocs-core/page-tree';
import { getMDXComponents } from '@/components/mdx';
import { ProjectIcon } from '@/components/project-icon';
import { pageMetadata, SiteHomeLayout, siteNavigation } from '@/components/site-layout';
import { projectTree, publishedPages, source } from '@/lib/source';
import { alternateLocale, copy, guidesPath, localizedPath, projects, type Locale } from '@/lib/site';

function ProjectList({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <ul className="grid gap-3">
      {projects.map((project) => (
        <li key={project.slug}>
          <Link
            href={guidesPath(locale, [project.slug])}
            className="group flex items-center gap-4 rounded-xl bg-fd-card p-4 shadow-sm transition-colors hover:bg-fd-accent"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-fd-background text-fd-primary">
              <ProjectIcon slug={project.slug} className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium">{t.projects[project.slug].title}</span>
              <span className="block text-sm text-fd-muted-foreground">{t.projects[project.slug].description}</span>
            </span>
            <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-fd-muted-foreground" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function IndexPage({ locale, docs = false }: { locale: Locale; docs?: boolean }) {
  const t = copy[locale];
  const other = alternateLocale(locale);
  return (
    <SiteHomeLayout locale={locale} alternatePath={docs ? guidesPath(other) : localizedPath(other)}>
      <div className="mx-auto w-full max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-semibold tracking-tight">{docs ? t.guides : t.site}</h1>
        <p className="mt-3 text-fd-muted-foreground">{docs ? t.indexIntro : t.intro}</p>
        <div className="mt-8">
          <ProjectList locale={locale} />
        </div>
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
  return { project, page, alternatePath: guidesPath(other, translated ? slug : [project.slug]), translated };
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
  const guides = publishedPages(locale);
  const tree: Root = projectTree(locale, project.slug, title);
  const Body = page?.data.body;

  return (
    <DocsLayout {...siteNavigation(locale, alternatePath, translated)} tree={tree} tabs={false}>
      <DocsPage toc={page?.data.toc} full={page?.data.full}>
        <DocsTitle>{page?.data.title ?? title}</DocsTitle>
        <DocsDescription>{page?.data.description ?? t.projects[project.slug].description}</DocsDescription>
        <DocsBody>
          {Body && page ? (
            <Body components={getMDXComponents({ a: createRelativeLink(source, page) })} />
          ) : (
            <>
              {guides.length === 0 ? (
                <div className="not-prose flex items-center gap-3 rounded-xl bg-fd-muted p-4 text-sm text-fd-muted-foreground">
                  <BookOpen aria-hidden="true" className="size-5 shrink-0 text-fd-primary" />
                  <p>{t.empty}</p>
                </div>
              ) : (
                <div className="not-prose mt-2 grid gap-8 sm:grid-cols-2">
                  {tree.children.map((group, groupIndex) => {
                    if (group.type !== 'folder') return null;
                    return (
                      <section key={groupIndex}>
                        <h2 className="text-sm font-semibold">{group.name}</h2>
                        <ul className="mt-3 grid gap-2">
                          {group.children.map((item, itemIndex) => (
                            item.type === 'page' ? (
                              <li key={itemIndex}>
                                <Link className="text-sm" href={item.url}>{item.name}</Link>
                              </li>
                            ) : null
                          ))}
                        </ul>
                      </section>
                    );
                  })}
                </div>
              )}
              {'repository' in project && (
                <p className="not-prose">
                  <a className="inline-flex items-center gap-1.5 text-sm text-fd-primary" href={project.repository}>
                    {t.repository} <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                </p>
              )}
            </>
          )}
        </DocsBody>
      </DocsPage>
    </DocsLayout>
  );
}
