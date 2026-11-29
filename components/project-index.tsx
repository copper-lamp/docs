import { ArrowRight, ArrowUpRight, Gamepad2, Package } from 'lucide-react';
import Link from 'next/link';
import { copy, guidesPath, projects, type Locale, type Project } from '@/lib/site';

export function ProjectIcon({ slug, className }: { slug: Project['slug']; className?: string }) {
  const Icon = slug === 'launcher' ? Gamepad2 : Package;
  return <Icon aria-hidden="true" className={className} />;
}

export function ProjectIndex({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <ul className="project-list">
      {projects.map((project) => (
        <li key={project.slug}>
          <Link href={guidesPath(locale, [project.slug])} className="project-card">
            <span className="project-icon"><ProjectIcon slug={project.slug} /></span>
            <span className="min-w-0">
              <span className="project-title">{t.projects[project.slug].title}</span>
              <span className="project-description">{t.projects[project.slug].description}</span>
            </span>
            <ArrowRight aria-hidden="true" className="project-arrow" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function RepositoryLink({ project, locale }: { project: Project; locale: Locale }) {
  if (!('repository' in project)) return null;
  return (
    <a className="repository-link" href={project.repository}>
      {copy[locale].repository} <ArrowUpRight aria-hidden="true" size={16} />
    </a>
  );
}
