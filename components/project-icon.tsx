import { Gamepad2, Package } from 'lucide-react';
import { projectIcons, type Project } from '@/lib/site';

export function ProjectIcon({ slug, className = 'size-4' }: { slug: Project['slug']; className?: string }) {
  const source = projectIcons[slug];
  if (source) {
    return (
      <img
        src={source}
        alt=""
        aria-hidden="true"
        width={64}
        height={64}
        decoding="async"
        className={className}
      />
    );
  }
  const Icon = slug === 'launcher' ? Gamepad2 : Package;
  return <Icon aria-hidden="true" className={className} />;
}
