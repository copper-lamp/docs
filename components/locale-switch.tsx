'use client';

import Link from 'next/link';
import { createContext, useContext, type ReactNode } from 'react';
import type { LanguageSelectProps, LanguageSelectTextProps } from 'fumadocs-ui/layouts/shared/slots/language-select';

type LocaleSwitchValue = {
  /** Path of the same page in the other locale, already resolved to a published page. */
  href: string;
  /** Name of the other locale, shown in the trigger. */
  name: string;
  lang: string;
  hint?: string;
};

const LocaleSwitchContext = createContext<LocaleSwitchValue | null>(null);

export function LocaleSwitchProvider({ value, children }: { value: LocaleSwitchValue; children: ReactNode }) {
  return <LocaleSwitchContext.Provider value={value}>{children}</LocaleSwitchContext.Provider>;
}

/**
 * Language trigger in the header and in the mobile drawer; the site has one alternate locale,
 * so the trigger is a direct link instead of a popover.
 *
 * Fumadocs passes the slot only its shell classes and the button variant; the stock trigger adds
 * the matching button shell inside LanguageSelect. This component therefore builds that shell
 * itself. Without the flex layout the icon, name and chevron stack vertically.
 */
export function LocaleSwitchLink({ className, variant, children }: LanguageSelectProps) {
  const value = useContext(LocaleSwitchContext);
  if (!value) return null;
  const shell =
    variant === 'secondary'
      ? 'border bg-fd-secondary text-fd-secondary-foreground'
      : '';
  return (
    <Link
      className={[
        'inline-flex items-center justify-center p-1.5 gap-1.5',
        'text-sm font-medium transition-colors duration-100',
        'focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-fd-ring',
        'hover:bg-fd-accent hover:text-fd-accent-foreground',
        shell,
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      href={value.href}
      title={value.hint}
      aria-label={value.hint ?? value.name}
      lang={value.lang}
    >
      {children}
    </Link>
  );
}

export function LocaleSwitchText(_props: LanguageSelectTextProps) {
  const value = useContext(LocaleSwitchContext);
  if (!value) return null;
  return <span lang={value.lang}>{value.name}</span>;
}
