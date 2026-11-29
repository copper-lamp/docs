import { brandAvatar } from '@/lib/site';

export function BrandAvatar({ className = 'size-5' }: { className?: string }) {
  return (
    <img
      src={brandAvatar}
      alt=""
      aria-hidden="true"
      width={64}
      height={64}
      decoding="async"
      className={className}
    />
  );
}
