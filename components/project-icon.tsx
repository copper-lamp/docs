import { Gamepad2, Package } from 'lucide-react';
import type { Project } from '@/lib/site';

export function ProjectIcon({ slug, className }: { slug: Project['slug']; className?: string }) {
  const Icon = slug === 'launcher' ? Gamepad2 : Package;
  return <Icon aria-hidden="true" className={className} />;
}
